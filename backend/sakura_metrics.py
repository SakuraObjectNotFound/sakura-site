"""Bounded request concurrency and one aggregate per minute for local HTTP services."""
import json
import sqlite3
import sys
import time
from collections import Counter, defaultdict, deque
from contextlib import contextmanager
from functools import wraps
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import BoundedSemaphore, Event, Lock, local

MIB = 1024 * 1024
_active = local()


def _cgroup():
    try:
        for line in Path("/proc/self/cgroup").read_text().splitlines():
            if line.startswith("0::/"):
                relative = Path(line[4:])
                if ".." not in relative.parts and not relative.is_absolute():
                    return Path("/sys/fs/cgroup") / relative
    except (OSError, UnicodeError):
        pass


def _number(path, key=None):
    try:
        text = path.read_text(encoding="ascii")
        if key is None:
            return int(text)
        for line in text.splitlines():
            if line.startswith(key):
                return int(line.split()[1])
    except (OSError, ValueError, IndexError):
        pass


def _p95(samples):
    if samples:
        return sorted(samples)[(95 * len(samples) - 1) // 100]


def acquire(slots, timeout=0.02):
    """Wait up to the read budget (default 20 ms). Never retry a write."""
    start = time.monotonic_ns()
    ok = slots.acquire(timeout=timeout)
    values = getattr(_active, "values", None)
    if values is not None:
        values["queue_us"] += (time.monotonic_ns() - start) // 1000
        if not ok:
            values["busy"] += 1
    return ok


class Connection(sqlite3.Connection):
    def execute(self, sql, *args, **kwargs):
        values = getattr(_active, "values", None)
        if values is None:
            return super().execute(sql, *args, **kwargs)
        start = time.monotonic_ns()
        measure = sql == "BEGIN IMMEDIATE"
        try:
            return super().execute(sql, *args, **kwargs)
        except sqlite3.OperationalError as exc:
            # Python 3.10 does not expose sqlite_errorcode.
            if getattr(exc, "sqlite_errorcode", 0) & 255 in (5, 6) or "locked" in str(exc):
                values["locked"] += 1
                measure = True
            raise
        finally:
            if measure:
                values["lock_us"] += (time.monotonic_ns() - start) // 1000


class Metrics:
    def __init__(self, routes, warning_mib):
        self.routes = frozenset(routes.split())
        self.warning_mib = warning_mib
        self.lock = Lock()
        self.requests = defaultdict(Counter)
        self.events = Counter()
        self.group = _cgroup()
        self.samples = defaultdict(list)
        self.start = self.next_sample = time.monotonic()
        self.cpu = self.cpu_usage()
        self.oom = self.oom_kills()

    def cpu_usage(self):
        if self.group:
            return _number(self.group / "cpu.stat", "usage_usec ")
        return time.process_time_ns() // 1000

    def oom_kills(self):
        if self.group:
            return _number(self.group / "memory.events", "oom_kill ")

    @contextmanager
    def request(self, method, path):
        route = path.partition("?")[0]
        if route.startswith("/posts/"):
            route = "/posts"
        # Only constant names go into the map, even on invalid or forbidden requests.
        label = method + " " + route if method in ("GET", "POST") and route in self.routes else "other"
        start, cpu = time.monotonic_ns(), time.thread_time_ns()
        _active.values = values = Counter(count=1)
        try:
            yield
        finally:
            del _active.values
            values["cpu_us"] = (time.thread_time_ns() - cpu) // 1000
            values["elapsed_us"] = (time.monotonic_ns() - start) // 1000
            with self.lock:
                self.requests[label].update(values)

    def event(self, key):
        with self.lock:
            self.events[key] += 1

    def tick(self):
        now = time.monotonic()
        if now < self.next_sample:
            return
        self.next_sample = now + 1
        rss = _number(Path("/proc/self/status"), "VmRSS:")
        if rss is not None:
            self.samples["rss"].append(rss * 1024)
        if self.group:
            memory = _number(self.group / "memory.current")
            if memory is not None:
                self.samples["cgroup"].append(memory)
        if now - self.start < 60:
            return
        with self.lock:
            requests, self.requests = self.requests, defaultdict(Counter)
            events, self.events = self.events, Counter()
        cpu, oom = self.cpu_usage(), self.oom_kills()
        rss = _p95(self.samples["rss"])
        memory = _p95(self.samples["cgroup"])
        kills = oom - self.oom if oom is not None and self.oom is not None else None
        usage = cpu - self.cpu if cpu is not None and self.cpu is not None else None
        warning = max(rss or 0, memory or 0) >= self.warning_mib * MIB
        summary = dict(
            event="sakura_resources", seconds=round(now - self.start, 2),
            rss_p95_bytes=rss, cgroup_p95_bytes=memory, cpu_us=usage,
            cpu_source="cgroup" if self.group else "process", oom_kill=kills,
            warning_mib=self.warning_mib, memory_warning=warning,
            events=events, routes=requests,
        )
        self.start, self.cpu, self.oom = now, cpu, oom
        self.samples.clear()
        print(json.dumps(summary, separators=(",", ":")), file=sys.stderr, flush=True)


def measured(handler):
    @wraps(handler)
    def wrapped(self):
        with self.server.metrics.request(self.command, self.path):
            return handler(self)
    return wrapped


class ReadSlots:
    """Transfer each released slot to the oldest waiter before admitting newcomers."""

    def __init__(self, capacity):
        self.capacity = self.free = capacity
        self.lock = Lock()
        self.waiters = deque()

    def acquire(self, *, timeout):
        with self.lock:
            if self.free:
                self.free -= 1
                return True
            ready = Event()
            self.waiters.append(ready)
        if ready.wait(timeout):
            return True
        # A release may race with the deadline. Never lose a transferred slot.
        with self.lock:
            if ready.is_set():
                return True
            self.waiters.remove(ready)
            return False

    def release(self):
        with self.lock:
            if self.waiters:
                self.waiters.popleft().set()
            elif self.free < self.capacity:
                self.free += 1
            else:
                raise ValueError("read slot released twice")


class BoundedServer(ThreadingHTTPServer):
    """Cap threads before parsing HTTP. Application slots are a separate limit."""
    # Buffer one additional burst in the kernel, never in extra handler threads.
    request_queue_size = 32
    admission_timeout = 0.15

    def __init__(self, address, handler, metrics):
        self.metrics = metrics
        self.slots = BoundedSemaphore(16)
        super().__init__(address, handler)

    def process_request(self, request, address):
        if not self.slots.acquire(timeout=self.admission_timeout):
            self.metrics.event("connections_rejected")
            self.shutdown_request(request)
            return
        try:
            super().process_request(request, address)
        except BaseException:
            self.slots.release()
            raise

    def process_request_thread(self, request, address):
        try:
            super().process_request_thread(request, address)
        finally:
            self.slots.release()

    def handle_error(self, request, client_address):
        # Suppress the default traceback and client details in journald.
        self.metrics.event("handler_errors")

    def service_actions(self):
        self.metrics.tick()
