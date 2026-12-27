"""Loopback-only, read-only search. No model, outbound calls or question logs."""
import json
import re
import sqlite3
import sys
import time
from contextlib import closing, contextmanager
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from threading import BoundedSemaphore, Lock

from corpus import DB
from retrieve import RECENT, query_terms, passage, retrieve

# Installed beside this script, shared from backend/ in the source tree.
sys.path.append(str(Path(__file__).resolve().parents[1]))
from sakura_metrics import BoundedServer, Connection, Metrics, acquire, measured

# The private gateway has two workers and a two-second socket deadline.
# Keep CPU-heavy FTS/reranking to two at once, including direct local calls.
READERS = 2
WAIT_SECONDS = 0.4
SLOT = BoundedSemaphore(READERS)
LIMIT_LOCK = Lock()
BUCKETS = {}
BUCKET_MINUTE = None
ERRORS = (OSError, sqlite3.Error, ValueError, KeyError, IndexError, TypeError)


def expire_buckets():
    # Called under LIMIT_LOCK. All counters share the same fixed minute.
    global BUCKET_MINUTE
    minute = int(time.monotonic() // 60)
    if BUCKET_MINUTE != minute:
        BUCKETS.clear()
        BUCKET_MINUTE = minute


def permit(visitor):
    with LIMIT_LOCK:
        expire_buckets()
        if len(BUCKETS) >= 2048 and visitor not in BUCKETS:
            return False
        count = BUCKETS.get(visitor, 0) + 1
        BUCKETS[visitor] = count
        return count <= 5


def index():
    # Each checkout has a single owner. Don't retain bound search terms in
    # prepared statements between requests.
    return sqlite3.connect(DB.as_uri() + "?mode=ro", uri=True, timeout=0.4, factory=Connection,
                           check_same_thread=False, cached_statements=0)


def one_read():
    return closing(index())


def ready():
    with closing(index()) as db:
        return bool(db.execute("SELECT 1 FROM refresh WHERE source IN ('zh','en') LIMIT 1").fetchone())


def summarize(q, lang, hit):
    if RECENT.search(q.lower()) and not query_terms(q):
        return hit["date"] + " · " + hit["title"]
    if "/reading/" in hit["url"] and re.search(r"作者|谁写|谁是|author|who wrote", q, re.I):
        author, mark, _ = hit["text"].partition(" · ")
        if mark and len(author) <= 120:
            return ("《" + hit["title"] + "》的作者是" + author + "。" if lang == "zh"
                    else hit["title"] + " — " + author + ".")
    if "/releases/tag/" in hit["url"] and re.search(r"版本|version|release", q, re.I):
        return hit["publisher"] + " · " + hit["title"] + " (" + hit["date"] + ")"
    return ""


def context(q, lang, reader=one_read):
    """Return bounded evidence for the authenticated Worker without using the model."""
    with reader() as db:
        hits = retrieve(db, q, lang, limit=6)
    terms = set(query_terms(q))
    for hit in hits:
        excerpt = passage(hit, q, terms).split("\n", 1)[-1]
        text = hit["text"]
        start = max(0, text.find(excerpt) - 100)
        hit["text"] = text[:1100] if start < 160 else text[:120] + " … " + text[start:start + 960]
    return hits


SITE = re.compile(r"本站|本网站|这个网站|站内|本博客|这个站|贵站|本篇|阅读室|这篇文章|"
                  r"\b(?:this (?:site|website|blog|article)|your website|on the site|reading room)\b", re.I)
LIVE = re.compile(r"最新|目前|当前|今天|今日|实时|刚刚|明天|昨天|新闻|行情|股价|汇率|比分|"
                  r"\b(today|now|current|currently|latest|tomorrow|news|yesterday|live|stock price|exchange rate)\b", re.I)


def site_answer(q, lang):
    if not (SITE.search(q) or re.search(r"站长|博主|objectnotfound|site owner|webmaster", q, re.I)):
        return
    if not re.search(r"作者|站长|博主|谁|开发者|创办人|github|author|who|owner|webmaster", q, re.I):
        return
    if re.search(r"《|文章|作品|小说|散文|章节|article|book|story|poem", q, re.I):
        return
    zh = lang == "zh"
    return {"kind":"site", "answer": ("本站作者署名为 objectnotfound，GitHub 用户名是 SakuraObjectNotFound。"
            if zh else "The site author writes as objectnotfound and uses SakuraObjectNotFound on GitHub."),
            "sources":[{"title":"关于本站" if zh else "About this site", "publisher":"objectnotfound",
                        "url":"https://objectnotfound.top/" + ("zh/" if zh else "") + "about/", "date":"", "checked":""}]}


def answer(q, lang, reader=one_read):
    site = site_answer(q, lang)
    if site:
        return site
    with reader() as db:
        hits = retrieve(db, q, lang)
    if not hits:
        live = SITE.search(q) or LIVE.search(q) or RECENT.search(q.lower())
        if live:
            message = "站内和订阅中没有可核实的资料。" if lang == "zh" else "No verified source in the library or feeds."
        else:
            message = "当前仅能查找资料，请换个关键词或稍后再试。" if lang == "zh" else "Only search is available. Try another keyword or try again later."
        return {"kind": "notice", "sources": [], "answer": message}
    return {"kind": "sources", "answer": summarize(q, lang, hits[0]),
            "sources": [{k: v for k, v in hit.items() if k != "text"} for hit in hits]}


class Server(BoundedServer):
    def __init__(self, address, handler):
        self.pool_lock = Lock()
        self.idle = []
        self.closed = False
        super().__init__(address, handler, Metrics("/health /ask /context", 307))

    @contextmanager
    def reader(self):
        # WAL commits become visible on the next SELECT. Also handle an index
        # file swapped by an operator, without holding a transaction open.
        info = DB.stat()
        identity = (DB, info.st_dev, info.st_ino)
        with self.pool_lock:
            previous, db = self.idle.pop() if self.idle else (None, None)
        if previous != identity:
            if db is not None:
                db.close()
            db = index()
        try:
            yield db
            with self.pool_lock:
                if not self.closed and not db.in_transaction and len(self.idle) < READERS:
                    self.idle.append((identity, db))
                    db = None
        finally:
            if db is not None:
                db.close()

    def server_close(self):
        super().server_close()
        with self.pool_lock:
            self.closed = True
            for _, db in self.idle:
                db.close()
            self.idle.clear()

    def service_actions(self):
        super().service_actions()
        with LIMIT_LOCK:
            expire_buckets()


class Service(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(3)

    def log_message(self, *_):
        pass

    def send(self, **obj):
        raw = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        if obj.get("busy"):
            self.send_header("Retry-After", "1")
        self.end_headers()
        self.wfile.write(raw)

    @measured
    def do_GET(self):
        try:
            ok = self.path == "/health" and ready()
        except ERRORS:
            ok = False
        self.send(available=ok)

    @measured
    def do_POST(self):
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if self.path not in ("/ask", "/context") or not 0 < size <= 16384:
                return self.send(available=False)
            body = json.loads(self.rfile.read(size))
            if not isinstance(body, dict):
                return self.send(available=False)
            mode, lang, visitor = body.get("mode", "ask"), body["lang"], body["visitor"]
            if mode != "ask" or lang not in ("en", "zh") or not isinstance(visitor, str):
                return self.send(available=False)
            q = body["question"]
            if not isinstance(q, str) or not 2 <= len(q.strip()) <= 1000:
                return self.send(available=False)
            if not permit(self.path + ":" + visitor):
                self.server.metrics.event("rate_limited")
                return self.send(available=True, busy=True)
            if not acquire(SLOT, timeout=WAIT_SECONDS):
                return self.send(available=True, busy=True)
            try:
                if self.path == "/context":
                    result = {"sources": context(q.strip(), lang, self.server.reader)}
                else:
                    result = answer(q.strip(), lang, self.server.reader)
            finally:
                SLOT.release()
        except ERRORS:
            return self.send(available=False)
        self.send(available=True, **result)


if __name__ == "__main__":
    Server(("127.0.0.1", 18087), Service).serve_forever()
