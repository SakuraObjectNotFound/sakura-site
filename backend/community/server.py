import argparse
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

DB = Path(os.environ.get("COMMUNITY_DB", "community.sqlite3"))
SESSION = "__Host-sakura-community"
SESSION_AGE = 14 * 86400
KEY = r"(?:blog|reading):[a-z0-9-]{1,100}|forum:[0-9a-f]{32}"
LIMIT = 24

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS invites (
  token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT, thread TEXT NOT NULL,
  author INTEGER NOT NULL REFERENCES users(id), parent INTEGER REFERENCES posts(id),
  body TEXT NOT NULL, created INTEGER NOT NULL, approved INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS posts_thread ON posts(thread, approved, id);
CREATE TABLE IF NOT EXISTS topics (
  key TEXT PRIMARY KEY, title TEXT NOT NULL, root INTEGER NOT NULL REFERENCES posts(id)
);
CREATE TABLE IF NOT EXISTS activity (
  actor TEXT NOT NULL, action TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS activity_time ON activity(at);
CREATE TABLE IF NOT EXISTS submissions (
  author INTEGER NOT NULL REFERENCES users(id), token TEXT NOT NULL, at INTEGER NOT NULL,
  PRIMARY KEY(author,token)
);
"""

class ApiError(Exception):
    def __init__(self, status, code):
        self.status = status
        self.code = code


@contextmanager
def database(write=False):
    db = sqlite3.connect(DB, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    try:
        with db:
            if write:
                db.execute("BEGIN IMMEDIATE")
            yield db
    finally:
        db.close()


def initialize():
    DB.parent.mkdir(parents=True, exist_ok=True)
    with database() as db:
        db.execute("PRAGMA journal_mode=WAL")
        db.executescript(SCHEMA)


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def clean(data, name, minimum, maximum):
    value = data.get(name)
    if not isinstance(value, str):
        raise ApiError(400, "invalid")
    value = value.strip()
    if not minimum <= len(value) <= maximum or "\x00" in value:
        raise ApiError(400, "invalid")
    return value


def limit(db, actor, action, count, seconds):
    now = int(time.time())
    db.execute("DELETE FROM activity WHERE at < ?", (now - 86400,))
    current = db.execute(
        "SELECT count(*) FROM activity WHERE actor=? AND action=? AND at>?",
        (actor, action, now - seconds),
    ).fetchone()[0]
    if current >= count:
        raise ApiError(429, "rate_limit")
    db.execute("INSERT INTO activity VALUES (?,?,?)", (actor, action, now))


def insert_post(db, key, user, body, parent=None):
    if parent is not None and not db.execute(
        "SELECT 1 FROM posts WHERE id=? AND thread=? AND approved=1", (parent, key)
    ).fetchone():
        raise ApiError(404, "missing")
    return db.execute(
        "INSERT INTO posts(thread,author,parent,body,created) VALUES (?,?,?,?,?)",
        (key, user, parent, body, int(time.time())),
    ).lastrowid


class Service(BaseHTTPRequestHandler):
    server_version = "SakuraCommunity"
    protocol_version = "HTTP/1.0"

    def setup(self):
        super().setup()
        self.connection.settimeout(5)

    def log_message(self, *_):
        pass

    def send_json(self, status, value, cookie=None):
        payload = json.dumps(value, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(payload)))
        if cookie is not None:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(payload)

    def read_json(self):
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 16384 or self.headers.get_content_type() != "application/json":
                raise ApiError(400, "invalid")
            result = json.loads(self.rfile.read(size))
        except (ValueError, UnicodeError) as error:
            raise ApiError(400, "invalid") from error
        if not isinstance(result, dict):
            raise ApiError(400, "invalid")
        return result

    def session_token(self):
        cookie = SimpleCookie()
        cookie.load(self.headers.get("Cookie", ""))
        value = cookie[SESSION].value if SESSION in cookie else ""
        return digest(value) if re.fullmatch(r"[A-Za-z0-9_-]{43}", value) else ""

    def current_user(self, db):
        return db.execute(
            "SELECT users.id,users.name FROM sessions JOIN users ON users.id=sessions.user_id "
            "WHERE sessions.token=? AND sessions.expires>?",
            (self.session_token(), int(time.time())),
        ).fetchone()

    def route(self):
        supplied = self.headers.get("X-Community-Key", "")
        if not hmac.compare_digest(supplied.encode(), self.server.proxy_key.encode()):
            raise ApiError(403, "forbidden")

        request = urlsplit(self.path)
        path = unquote(request.path)
        if self.command == "GET":
            return self.read(path, request.query)
        return self.write(path, self.read_json())

    def read(self, path, query):
        try:
            before = int(parse_qs(query).get("before", ["9223372036854775807"])[0])
            if not 0 < before <= 9223372036854775807:
                raise ValueError
        except ValueError as error:
            raise ApiError(400, "invalid") from error

        with database() as db:
            if path == "/health":
                db.execute("SELECT 1 FROM users LIMIT 1")
                return 200, {"ok": True}, None
            if path == "/session":
                user = self.current_user(db)
                return 200, {"name": user["name"] if user else None}, None
            if path == "/topics":
                rows = db.execute(
                    "SELECT topics.key,topics.title,posts.id,posts.created,users.name "
                    "FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
                    "WHERE posts.approved=1 AND posts.id<? ORDER BY posts.id DESC LIMIT ?",
                    (before, LIMIT + 1),
                ).fetchall()
                return 200, page(rows), None
            key = post_key(path)
            topic = find_topic(db, key)
            rows = db.execute(
                "SELECT posts.id,posts.body,posts.created,users.name, reply_user.name AS reply_to "
                "FROM posts JOIN users ON users.id=posts.author "
                "LEFT JOIN posts AS parent ON parent.id=posts.parent AND parent.approved=1 "
                "LEFT JOIN users AS reply_user ON reply_user.id=parent.author "
                "WHERE posts.thread=? AND posts.approved=1 AND posts.id<? "
                "AND posts.id!=? ORDER BY posts.id DESC LIMIT ?",
                (key, before, topic["root"] if topic else 0, LIMIT + 1),
            ).fetchall()
            result = page(rows)
            if topic:
                result["topic"] = dict(topic)
            return 200, result, None

    def write(self, path, data):
        if path == "/login":
            return self.login(data)
        with database(write=True) as db:
            if path == "/logout":
                db.execute("DELETE FROM sessions WHERE token=?", (self.session_token(),))
                return 200, {"ok": True}, session_cookie("", 0)
            user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            submission = clean(data, "submission", 36, 36)
            if not re.fullmatch(r"[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}", submission):
                raise ApiError(400, "invalid")
            now = int(time.time())
            db.execute("DELETE FROM submissions WHERE at<?", (now - 86400,))
            fresh = db.execute("INSERT OR IGNORE INTO submissions VALUES (?,?,?)", (user["id"], submission, now))
            if not fresh.rowcount:
                return 202, {"pending": True}, None
            limit(db, f"user:{user['id']}", "post", 8, 600)
            limit(db, "all", "post", 240, 86400)
            body = clean(data, "body", 1, 3000)
            if path == "/topics":
                title = clean(data, "title", 2, 100)
                key = "forum:" + secrets.token_hex(16)
                root = insert_post(db, key, user["id"], body)
                db.execute("INSERT INTO topics VALUES (?,?,?)", (key, title, root))
            else:
                key = post_key(path)
                find_topic(db, key)
                parent = data.get("parent")
                if parent is not None and (type(parent) is not int or not 0 < parent < 2**63):
                    raise ApiError(400, "invalid")
                insert_post(db, key, user["id"], body, parent)
        return 202, {"pending": True}, None

    def login(self, data):
        code = clean(data, "code", 32, 64)
        actor = self.headers.get("X-Community-Visitor", "shared")
        if not re.fullmatch(r"[a-f0-9]{64}", actor):
            actor = "shared"
        now = int(time.time())
        with database(write=True) as db:
            limit(db, actor, "login", 10, 600)
            limit(db, "all", "login", 240, 600)
            db.execute("DELETE FROM sessions WHERE expires<=?", (now,))
            invite = db.execute(
                "SELECT user_id FROM invites WHERE token=? AND expires>?", (digest(code), now)
            ).fetchone()
            if invite is None:
                return 401, {"error": "invalid_code"}, None
            db.execute("DELETE FROM invites WHERE token=?", (digest(code),))
            db.execute("DELETE FROM sessions WHERE token=?", (self.session_token(),))
            token = secrets.token_urlsafe(32)
            db.execute("INSERT INTO sessions VALUES (?,?,?)", (digest(token), invite["user_id"], now + SESSION_AGE))
            name = db.execute("SELECT name FROM users WHERE id=?", (invite["user_id"],)).fetchone()["name"]
        return 200, {"name": name}, session_cookie(token, SESSION_AGE)

    def dispatch(self):
        try:
            try:
                status, payload, cookie = self.route()
            except ApiError as error:
                status, payload, cookie = error.status, {"error": error.code}, None
            except sqlite3.Error:
                status, payload, cookie = 503, {"error": "unavailable"}, None
            self.send_json(status, payload, cookie)
        except (BrokenPipeError, ConnectionResetError, TimeoutError):
            pass

    do_GET = dispatch
    do_POST = dispatch


def page(rows):
    visible = rows[:LIMIT]
    return {"items": [dict(row) for row in visible], "before": visible[-1]["id"] if len(rows) > LIMIT else None}


def post_key(path):
    match = re.fullmatch(rf"/posts/({KEY})", path)
    if match is None:
        raise ApiError(404, "missing")
    return match[1]


def find_topic(db, key):
    if not key.startswith("forum:"):
        return None
    topic = db.execute(
        "SELECT topics.title,topics.root,posts.id,posts.body,posts.created,users.name "
        "FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
        "WHERE topics.key=? AND posts.approved=1",
        (key,),
    ).fetchone()
    if topic is None:
        raise ApiError(404, "missing")
    return topic


def session_cookie(value, age):
    return f"{SESSION}={value}; Max-Age={age}; Path=/; Secure; HttpOnly; SameSite=Strict"


def admin(action, value):
    with database(write=action != "pending") as db:
        if action == "invite":
            name = clean({"name": value}, "name", 2, 32)
            db.execute("INSERT OR IGNORE INTO users(name) VALUES (?)", (name,))
            user = db.execute("SELECT id FROM users WHERE name=?", (name,)).fetchone()
            db.execute("DELETE FROM invites WHERE expires<=?", (int(time.time()),))
            code = secrets.token_urlsafe(32)
            db.execute("INSERT INTO invites VALUES (?,?,?)", (digest(code), user["id"], int(time.time()) + 86400))
            print(code)
        elif action == "pending":
            rows = db.execute(
                "SELECT posts.id,posts.thread,topics.title,users.name,posts.body "
                "FROM posts JOIN users ON users.id=posts.author "
                "LEFT JOIN topics ON topics.root=posts.id "
                "WHERE posts.approved=0 ORDER BY posts.id LIMIT 100"
            )
            for row in rows:
                print(json.dumps(dict(row), ensure_ascii=False))
        else:
            status = {"approve": 1, "hide": -1}[action]
            if db.execute("UPDATE posts SET approved=? WHERE id=?", (status, int(value))).rowcount != 1:
                raise SystemExit("Post ID not found.")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["serve", "invite", "pending", "approve", "hide"])
    parser.add_argument("value", nargs="?")
    args = parser.parse_args()
    initialize()
    if args.action != "serve":
        if args.action != "pending" and args.value is None:
            parser.error("This command requires a value.")
        admin(args.action, args.value)
        return
    key = os.environ.get("COMMUNITY_PROXY_KEY", "")
    if len(key) < 32:
        raise SystemExit("Set COMMUNITY_PROXY_KEY to a random secret of at least 32 characters.")
    from threading import BoundedSemaphore

    class Server(ThreadingHTTPServer):
        slots = BoundedSemaphore(16)

        def process_request(self, request, address):
            if not self.slots.acquire(blocking=False):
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

    with Server(("127.0.0.1", int(os.environ.get("COMMUNITY_PORT", "8791"))), Service) as server:
        server.proxy_key = key
        server.serve_forever()


if __name__ == "__main__":
    main()
