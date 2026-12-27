import io
import json
import sqlite3
import tempfile
import unittest
from contextlib import closing, redirect_stderr
from http.client import HTTPConnection
from pathlib import Path
from threading import BoundedSemaphore, Thread
from unittest.mock import patch

import server
import sakura_metrics as metrics


class ResourceTest(unittest.TestCase):
    def test_minute_p95_warning_oom_delta_and_private_route_labels(self):
        with tempfile.TemporaryDirectory() as tmp, patch("sakura_metrics._cgroup", return_value=Path(tmp)):
            root = Path(tmp)
            (root / "cpu.stat").write_text("usage_usec 10\n")
            (root / "memory.events").write_text("oom_kill 3\n")
            (root / "memory.current").write_text(str(128 * metrics.MIB))
            stats = metrics.Metrics("/posts /login", 128)
            with stats.request("GET", "/posts/blog:sensitive?account=private"):
                self.assertFalse(metrics.acquire(BoundedSemaphore(0), timeout=0))
            with stats.request("POST", "/private/unknown"):
                pass
            start = stats.start
            (root / "cpu.stat").write_text("usage_usec 145\n")
            (root / "memory.events").write_text("oom_kill 4\n")
            output = io.StringIO()
            with redirect_stderr(output), patch("sakura_metrics.time.monotonic") as now:
                for i in range(60):
                    now.return_value = start + i
                    stats.tick()
                self.assertEqual(output.getvalue(), "")
                now.return_value = start + 60
                stats.tick()
                stats.tick()
            raw = output.getvalue()
            self.assertNotIn("private", raw)
            self.assertNotIn("sensitive", raw)
            report = json.loads(raw)
            self.assertEqual(report["cpu_us"], 135)
            self.assertEqual(report["oom_kill"], 1)
            self.assertEqual(report["routes"]["GET /posts"]["busy"], 1)
            self.assertEqual(report["routes"]["other"]["count"], 1)
            self.assertTrue(report["memory_warning"])
            self.assertEqual(report["cgroup_p95_bytes"], 128 * metrics.MIB)
            self.assertFalse(stats.requests)
            self.assertEqual(metrics._p95([0]*19+[1]), 0)

    def test_sqlite_contention_is_counted_without_logging_sql(self):
        stats = metrics.Metrics("/login", 128)
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "test.sqlite"
            with closing(sqlite3.connect(path)) as writer, closing(
                sqlite3.connect(path, timeout=0.01, factory=metrics.Connection)
            ) as contender:
                writer.execute("BEGIN IMMEDIATE")
                with self.assertRaises(sqlite3.OperationalError), stats.request("POST", "/login"):
                    contender.execute("BEGIN IMMEDIATE")
        row = stats.requests["POST /login"]
        self.assertEqual(row["locked"], 1)
        self.assertGreater(row["lock_us"], 0)
        self.assertNotIn("BEGIN", repr(row))

    def test_busy_read_sends_retry_after_and_still_checks_proxy_key(self):
        with server.Server(("127.0.0.1", 0), server.Service) as http:
            http.proxy_key = "synthetic"
            worker = Thread(target=http.serve_forever, args=(0.02,), daemon=True)
            worker.start()
            try:
                with patch.object(server, "PUBLIC_READERS", BoundedSemaphore(0)):
                    for headers, expected in [({}, 403), ({"X-Community-Key": "synthetic"}, 503)]:
                        with closing(HTTPConnection(*http.server_address, timeout=2)) as client:
                            client.request("GET", "/topics?board=private", headers=headers)
                            reply = client.getresponse()
                            self.assertEqual(reply.status, expected)
                            self.assertEqual(reply.getheader("Cache-Control"), "no-store")
                            if expected == 503:
                                self.assertEqual(reply.getheader("Retry-After"), "1")
                            reply.read()
            finally:
                http.shutdown()
                worker.join()
            self.assertNotIn("private", repr(http.metrics.requests))
            self.assertEqual(http.metrics.requests["GET /topics"]["busy"], 1)
