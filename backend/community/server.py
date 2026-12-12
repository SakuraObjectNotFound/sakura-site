import argparse
import hashlib
import hmac
import json
import os
import re
import secrets
import smtplib
import sqlite3
import sys
import time
import reader
from contextlib import contextmanager
from email.message import EmailMessage
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import BoundedSemaphore
from urllib.parse import parse_qs, unquote, urlsplit

DB = Path(os.environ.get("COMMUNITY_DB", "community.sqlite3"))
SESSION = "__Host-sakura-community"
SESSION_AGE = 30 * 86400
SESSION_MAX_AGE = 90 * 86400
RENEW_WINDOW = 7 * 86400
KEY = r"(?:blog|reading):[a-z0-9-]{1,100}|forum:[0-9a-f]{32}"
LIMIT = 24
BOARDS = ("general", "technology", "essays", "short-fiction", "chinese-fables")
PASSWORD_WORKERS = BoundedSemaphore(2)
USERNAME = r"[a-z0-9][a-z0-9_]{2,23}"
OWNER = "sakuraobjectnotfound"
SUPER_ADMIN = "objectnotfound"
EMAIL_CODE_AGE = 10 * 60
EMAIL_CODE_ATTEMPTS = 5
EMAIL_PATTERN = re.compile(r"[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}")
PUBLIC_AUTHOR = (
    "users.name,users.invited,"
    "(SELECT count(*) FROM posts AS contributions WHERE contributions.author=users.id "
    "AND contributions.approved=1) AS contributions"
)

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE,
  email TEXT, email_verified INTEGER NOT NULL DEFAULT 0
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
CREATE INDEX IF NOT EXISTS posts_author ON posts(author, approved);
CREATE TABLE IF NOT EXISTS topics (
  key TEXT PRIMARY KEY, title TEXT NOT NULL, root INTEGER NOT NULL REFERENCES posts(id)
);
CREATE TABLE IF NOT EXISTS activity (
  actor TEXT NOT NULL, action TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS activity_time ON activity(at);
CREATE INDEX IF NOT EXISTS activity_actor_action_time ON activity(actor, action, at);
CREATE INDEX IF NOT EXISTS posts_pending ON posts(id) WHERE approved=0;
CREATE TABLE IF NOT EXISTS submissions (
  author INTEGER NOT NULL REFERENCES users(id), token TEXT NOT NULL, at INTEGER NOT NULL,
  PRIMARY KEY(author,token)
);
CREATE TABLE IF NOT EXISTS registration_invites (
  token TEXT PRIMARY KEY, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS email_codes (
  email TEXT PRIMARY KEY, code TEXT NOT NULL, expires INTEGER NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0, sent INTEGER NOT NULL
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
        db.executescript(reader.SCHEMA)
    with database(write=True) as db:
        for table, columns in (
            ("users", {
                "username": "TEXT", "password": "TEXT", "invited": "INTEGER NOT NULL DEFAULT 0",
                "moderator": "INTEGER NOT NULL DEFAULT 0",
                "activation": "INTEGER NOT NULL DEFAULT 0",
                "email": "TEXT", "email_verified": "INTEGER NOT NULL DEFAULT 0",
            }),
            ("topics", {"board": "TEXT NOT NULL DEFAULT 'general'"}),
            ("sessions", {"created": "INTEGER NOT NULL DEFAULT 0"}),
        ):
            existing = {row["name"] for row in db.execute(f"PRAGMA table_info({table})")}
            for column, definition in columns.items():
                if column not in existing:
                    db.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")
        db.execute("CREATE UNIQUE INDEX IF NOT EXISTS users_username ON users(username)")
        db.execute("CREATE INDEX IF NOT EXISTS topics_by_board ON topics(board, root)")
        db.execute("CREATE INDEX IF NOT EXISTS topics_by_root ON topics(root)")
        db.execute("CREATE UNIQUE INDEX IF NOT EXISTS users_email ON users(email) WHERE email IS NOT NULL")
        db.execute("UPDATE users SET invited=1 WHERE password IS NULL")
        db.execute("UPDATE sessions SET created=expires-? WHERE created=0", (14 * 86400,))


def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def clean(data, name, minimum, maximum):
    value = data.get(name)
    if not isinstance(value, str):
        raise ApiError(400, "invalid")
    value = value.strip()
    if not minimum <= len(value) <= maximum or re.search(r"[\x00\ud800-\udfff]", value):
        raise ApiError(400, "invalid")
    return value


def normalize_email(value):
    if not isinstance(value, str):
        raise ApiError(400, "email_invalid")
    email = value.strip().lower()
    if (
        len(email) > 254
        or not EMAIL_PATTERN.fullmatch(email)
        or re.search(r"[\x00-\x20\x7f]", email)
    ):
        raise ApiError(400, "email_invalid")
    return email


def smtp_settings():
    host = os.environ.get("SMTP_HOST", "").strip()
    sender = os.environ.get("SMTP_FROM", "").strip() or os.environ.get("SMTP_USER", "").strip()
    if not host or not sender:
        return None
    try:
        port = int(os.environ.get("SMTP_PORT", "587"))
    except ValueError:
        port = 587
    return {
        "host": host,
        "port": port,
        "sender": sender,
        "user": os.environ.get("SMTP_USER", "").strip(),
        "password": os.environ.get("SMTP_PASSWORD", ""),
        "ssl": os.environ.get("SMTP_SSL", "0") == "1",
        "starttls": os.environ.get("SMTP_STARTTLS", "1") == "1",
    }


def send_email_code(email, code):
    settings = smtp_settings()
    if settings is None:
        raise ApiError(503, "email_unavailable")
    message = EmailMessage()
    message["Subject"] = "Sakura Site verification code"
    message["From"] = settings["sender"]
    message["To"] = email
    message.set_content(
        "Your Sakura Site verification code is "
        f"{code}. It expires in 10 minutes.\n\n"
        "Verify at https://zhongjiarong.eu.cc/account/\n\n"
        "If you did not request this code, ignore this email.\n\n"
        "---\n"
        f"你的 Sakura Site 验证码是 {code}，10 分钟内有效。\n"
        "验证地址：https://zhongjiarong.eu.cc/zh/account/\n"
        "如果不是你本人操作，请忽略这封邮件。\n"
    )
    try:
        if settings["ssl"]:
            with smtplib.SMTP_SSL(settings["host"], settings["port"], timeout=8) as server:
                if settings["user"]:
                    server.login(settings["user"], settings["password"])
                server.send_message(message)
        else:
            with smtplib.SMTP(settings["host"], settings["port"], timeout=8) as server:
                server.ehlo()
                if settings["starttls"]:
                    server.starttls()
                    server.ehlo()
                if settings["user"]:
                    server.login(settings["user"], settings["password"])
                server.send_message(message)
    except Exception as error:
        print(f"email delivery failed: {type(error).__name__}", file=sys.stderr)
        raise ApiError(503, "email_failed") from error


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


def credentials(data, minimum=12):
    username = clean(data, "username", 3, 24).lower()
    password = data.get("password")
    if not re.fullmatch(USERNAME, username) or not isinstance(password, str) or not minimum <= len(password) <= 128:
        raise ApiError(400, "credentials")
    try:
        return username, password.encode("utf-8")
    except UnicodeError as error:
        raise ApiError(400, "credentials") from error


def login_credentials(data):
    identifier = clean(data, "username", 3, 254).lower()
    password = data.get("password")
    if not isinstance(password, str) or not 1 <= len(password) <= 128:
        raise ApiError(400, "credentials")
    try:
        encoded = password.encode("utf-8")
    except UnicodeError as error:
        raise ApiError(400, "credentials") from error
    if "@" in identifier:
        try:
            identifier = normalize_email(identifier)
        except ApiError as error:
            raise ApiError(400, "credentials") from error
    elif not re.fullmatch(USERNAME, identifier):
        raise ApiError(400, "credentials")
    return identifier, encoded


def password_digest(password, salt):
    if not PASSWORD_WORKERS.acquire(blocking=False):
        raise ApiError(429, "rate_limit")
    try:
        return hashlib.scrypt(password, salt=salt, n=2**15, r=8, p=3, dklen=32, maxmem=64 * 1024**2).hex()
    finally:
        PASSWORD_WORKERS.release()


def encode_password(password):
    salt = secrets.token_bytes(16)
    return salt.hex() + ":" + password_digest(password, salt)


def password_matches(password, stored):
    salt, expected = stored.split(":")
    return hmac.compare_digest(password_digest(password, bytes.fromhex(salt)), expected)


def account_info(db, user_id):
    return dict(db.execute(
        f"SELECT users.id AS member,users.username,users.email,users.moderator,(users.password IS NULL) AS setup,{PUBLIC_AUTHOR} "
        "FROM users WHERE id=?", (user_id,)
    ).fetchone())


def require_moderator(user):
    if user is None or not user["moderator"]:
        raise ApiError(403, "forbidden")


def issue_registration_invite(db):
    now = int(time.time())
    db.execute("DELETE FROM registration_invites WHERE expires<=?", (now,))
    code = secrets.token_urlsafe(32)
    db.execute("INSERT INTO registration_invites VALUES (?,?)", (digest(code), now + 86400))
    return code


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

    def bearer(self):
        cookie = SimpleCookie()
        cookie.load(self.headers.get("Cookie", ""))
        value = cookie[SESSION].value if SESSION in cookie else ""
        return value if re.fullmatch(r"[A-Za-z0-9_-]{43}", value) else ""

    def session_token(self):
        token = self.bearer()
        return digest(token) if token else ""

    def current_user(self, db):
        return db.execute(
            "SELECT users.id,users.name,users.password,users.moderator,sessions.expires,sessions.created "
            "FROM sessions JOIN users ON users.id=sessions.user_id "
            "WHERE sessions.token=? AND sessions.expires>? AND users.activation=0",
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
        params = parse_qs(query)
        try:
            before = int(params.get("before", ["9223372036854775807"])[0])
            if not 0 < before <= 9223372036854775807:
                raise ValueError
        except ValueError as error:
            raise ApiError(400, "invalid") from error

        with database() as db:
            if path == "/reader":
                db.execute("BEGIN")
                user = self.current_user(db)
                if user is None:
                    raise ApiError(401, "login")
                article = params.get("article", [None])[0]
                if article is not None and not reader.ARTICLE.fullmatch(article):
                    raise ApiError(400, "invalid")
                return 200, reader.profile(db, user["id"], article), None
            if path == "/health":
                db.execute("SELECT 1 FROM users LIMIT 1")
                return 200, {"ok": True}, None
            if path == "/config":
                return 200, {"emailRequired": smtp_settings() is not None}, None
            if path == "/session":
                user = self.current_user(db)
                if not user:
                    return 200, {"name": None}, None
                session = account_info(db, user["id"])
                session["renewable"] = user["expires"] - int(time.time()) <= RENEW_WINDOW and (
                    user["expires"] < user["created"] + SESSION_MAX_AGE
                )
                return 200, session, None
            if path == "/moderation":
                require_moderator(self.current_user(db))
                return 200, {"items": moderation_rows(db)}, None
            if path == "/topics":
                board = params.get("board", [""])[0]
                if board and board not in BOARDS:
                    raise ApiError(400, "invalid")
                where = "topics.root<? AND posts.approved=1"
                values = [before]
                if board:
                    where += " AND topics.board=?"
                    values.append(board)
                rows = db.execute(
                    f"SELECT topics.key,topics.title,topics.board,posts.id,posts.created,{PUBLIC_AUTHOR} "
                    "FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
                    f"WHERE {where} ORDER BY topics.root DESC LIMIT ?",
                    (*values, LIMIT + 1),
                ).fetchall()
                return 200, page(rows), None
            key = post_key(path)
            topic = find_topic(db, key)
            rows = db.execute(
                f"SELECT posts.id,posts.body,posts.created,{PUBLIC_AUTHOR},reply_user.name AS reply_to "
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
        if path == "/email/code":
            return self.email_code(data)
        if path == "/email/bind":
            return self.email_bind(data)
        if path == "/account/name":
            return self.account_name(data)
        if path == "/account/password":
            return self.account_password(data)
        if path == "/login":
            return self.login(data)
        if path == "/register":
            return self.register(data)
        if path == "/activate":
            return self.activate(data)
        with database(write=True) as db:
            if path == "/logout":
                db.execute("DELETE FROM sessions WHERE token=?", (self.session_token(),))
                return 200, {"ok": True}, session_cookie("", 0)
            user = self.current_user(db)
            if path == "/session/renew":
                if user is None:
                    raise ApiError(401, "login")
                return self.renew(db, user)
            if path == "/moderation":
                require_moderator(user)
                post_id, approve = data.get("id"), data.get("approve")
                if type(post_id) is not int or not 0 < post_id < 2**63 or type(approve) is not bool:
                    raise ApiError(400, "invalid")
                changed = db.execute("UPDATE posts SET approved=? WHERE id=? AND approved=0", (1 if approve else -1, post_id))
                if changed.rowcount != 1:
                    raise ApiError(404, "missing")
                return 200, {"ok": True}, None
            if path == "/invite":
                require_moderator(user)
                limit(db, f"user:{user['id']}", "issue_invite", 12, 3600)
                return 200, {"code": issue_registration_invite(db)}, None
            if user is None:
                raise ApiError(401, "login")
            if path.startswith("/reader/"):
                return 200, reader.update(db, user["id"], path.split("/")[-1], data, ApiError), None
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
                board = data.get("board", "general")
                if board not in BOARDS:
                    raise ApiError(400, "invalid")
                key = "forum:" + secrets.token_hex(16)
                root = insert_post(db, key, user["id"], body)
                db.execute("INSERT INTO topics(key,title,root,board) VALUES (?,?,?,?)", (key, title, root, board))
            else:
                key = post_key(path)
                find_topic(db, key)
                parent = data.get("parent")
                if parent is not None and (type(parent) is not int or not 0 < parent < 2**63):
                    raise ApiError(400, "invalid")
                insert_post(db, key, user["id"], body, parent)
        return 202, {"pending": True}, None

    def auth_limit(self, action, count, username=None):
        actor = self.headers.get("X-Community-Visitor", "shared")
        if not re.fullmatch(r"[a-f0-9]{64}", actor):
            actor = "shared"
        with database(write=True) as db:
            limit(db, actor, action, count, 600)
            limit(db, "all", action, 120, 600)
            if username:
                limit(db, f"account:{username}", action, 15, 600)

    def code_digest(self, email, code):
        return hmac.new(
            self.server.proxy_key.encode(),
            f"{email}:{code}".encode(),
            hashlib.sha256,
        ).hexdigest()

    def check_email_code(self, db, email, code):
        row = db.execute(
            "SELECT code,expires,attempts FROM email_codes WHERE email=?", (email,)
        ).fetchone()
        if row is None:
            return False
        if row["expires"] < int(time.time()):
            db.execute("DELETE FROM email_codes WHERE email=?", (email,))
            return False
        if row["attempts"] >= EMAIL_CODE_ATTEMPTS:
            return False
        if not hmac.compare_digest(row["code"], self.code_digest(email, code)):
            db.execute("UPDATE email_codes SET attempts=attempts+1 WHERE email=?", (email,))
            return False
        db.execute("DELETE FROM email_codes WHERE email=?", (email,))
        return True

    def email_code(self, data):
        email = normalize_email(data.get("email"))
        if data.get("purpose") == "bind":
            with database() as db:
                user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            self.auth_limit("email_bind_code", 6)
        else:
            self.auth_limit("email_code", 6)
        code = f"{secrets.randbelow(1000000):06d}"
        now = int(time.time())
        with database(write=True) as db:
            limit(db, f"email:{email}", "email_code", 3, 600)
            limit(db, f"email:{email}", "email_code_day", 20, 86400)
            limit(db, "all", "email_code", 120, 600)
            db.execute("DELETE FROM email_codes WHERE expires<?", (now - 86400,))
            db.execute(
                "INSERT INTO email_codes(email,code,expires,attempts,sent) VALUES (?,?,?,0,?) "
                "ON CONFLICT(email) DO UPDATE SET code=excluded.code,expires=excluded.expires,"
                "attempts=0,sent=excluded.sent",
                (email, self.code_digest(email, code), now + EMAIL_CODE_AGE, now),
            )
        try:
            send_email_code(email, code)
        except ApiError:
            with database(write=True) as db:
                db.execute("DELETE FROM email_codes WHERE email=?", (email,))
            raise
        return 200, {"sent": True}, None

    def email_bind(self, data):
        email = normalize_email(data.get("email"))
        supplied = data.get("email_code")
        if not isinstance(supplied, str) or not re.fullmatch(r"[0-9]{6}", supplied.strip()):
            raise ApiError(400, "code_invalid")
        code = supplied.strip()
        result = None
        with database(write=True) as db:
            user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            limit(db, f"user:{user['id']}", "bind_email", 5, 3600)
            taken = db.execute(
                "SELECT 1 FROM users WHERE email=? AND id<>?", (email, user["id"])
            ).fetchone()
            if taken:
                raise ApiError(409, "email_taken")
            if self.check_email_code(db, email, code):
                db.execute(
                    "UPDATE users SET email=?,email_verified=1 WHERE id=?", (email, user["id"])
                )
                result = (200, account_info(db, user["id"]), None)
        if result is None:
            raise ApiError(400, "code_invalid")
        return result

    def account_name(self, data):
        name = clean(data, "name", 2, 32)
        with database(write=True) as db:
            user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            limit(db, f"user:{user['id']}", "name_change", 10, 3600)
            taken = db.execute(
                "SELECT 1 FROM users WHERE name=? COLLATE NOCASE AND id<>?", (name, user["id"])
            ).fetchone()
            if taken:
                raise ApiError(409, "name_taken")
            db.execute("UPDATE users SET name=? WHERE id=?", (name, user["id"]))
            return 200, account_info(db, user["id"]), None

    def account_password(self, data):
        current = data.get("current_password")
        replacement = data.get("new_password")
        if not isinstance(current, str) or not 1 <= len(current) <= 128:
            raise ApiError(400, "credentials")
        if not isinstance(replacement, str) or not 12 <= len(replacement) <= 128:
            raise ApiError(400, "credentials")
        try:
            current_bytes = current.encode("utf-8")
            replacement_bytes = replacement.encode("utf-8")
        except UnicodeError as error:
            raise ApiError(400, "credentials") from error
        if hmac.compare_digest(current_bytes, replacement_bytes):
            raise ApiError(400, "password_same")
        with database(write=True) as db:
            user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            limit(db, f"user:{user['id']}", "password_change", 5, 600)
            if not user["password"] or not password_matches(current_bytes, user["password"]):
                raise ApiError(401, "invalid_password")
            db.execute(
                "UPDATE users SET password=? WHERE id=?",
                (encode_password(replacement_bytes), user["id"]),
            )
            db.execute(
                "DELETE FROM sessions WHERE user_id=? AND token<>?",
                (user["id"], self.session_token()),
            )
            return 200, {"ok": True}, None

    def sign_in(self, db, user_id):
        now = int(time.time())
        db.execute("DELETE FROM sessions WHERE expires<=? OR token=?", (now, self.session_token()))
        token = secrets.token_urlsafe(32)
        db.execute("INSERT INTO sessions(token,user_id,expires,created) VALUES (?,?,?,?)",
                   (digest(token), user_id, now + SESSION_AGE, now))
        return 200, account_info(db, user_id), session_cookie(token, SESSION_AGE)

    def renew(self, db, user):
        now = int(time.time())
        if user["expires"] - now > RENEW_WINDOW:
            return 200, {"ok": True}, None
        expires = min(now + SESSION_AGE, user["created"] + SESSION_MAX_AGE)
        if expires > user["expires"]:
            db.execute("UPDATE sessions SET expires=? WHERE token=?", (expires, self.session_token()))
            return 200, {"ok": True}, session_cookie(self.bearer(), expires - now)
        return 200, {"ok": True}, None

    def login(self, data):
        identifier, password = login_credentials(data)
        self.auth_limit("login", 20, identifier)
        query = (
            "SELECT id,password,activation FROM users WHERE email=? AND email_verified=1"
            if "@" in identifier
            else "SELECT id,password,activation FROM users WHERE username=?"
        )
        with database() as db:
            user = db.execute(query, (identifier,)).fetchone()
        stored = user["password"] if user and user["password"] else ("00" * 16 + ":" + "00" * 32)
        if not password_matches(password, stored) or not user:
            raise ApiError(401, "invalid_login")
        with database(write=True) as db:
            current = db.execute("SELECT password,activation FROM users WHERE id=?", (user["id"],)).fetchone()
            if current is None or current["password"] != stored:
                raise ApiError(401, "invalid_login")
            if current["activation"]:
                return 200, {"activation": True}, None
            return self.sign_in(db, user["id"])

    def activate(self, data):
        username, initial_password = credentials(data, minimum=1)
        _, new_password = credentials({"username": username, "password": data.get("new_password")})
        self.auth_limit("activate", 10, username)
        code = clean(data, "code", 43, 43)
        if not re.fullmatch(r"[A-Za-z0-9_-]{43}", code) or initial_password == new_password:
            raise ApiError(400, "invalid_code")
        invite = digest(code)
        now = int(time.time())
        with database() as db:
            user = db.execute(
                "SELECT users.id,users.password FROM users JOIN invites ON invites.user_id=users.id "
                "WHERE users.username=? AND users.activation=1 AND invites.token=? AND invites.expires>?",
                (username, invite, now),
            ).fetchone()
        if not user or not password_matches(initial_password, user["password"]):
            raise ApiError(401, "invalid_code")
        replacement = encode_password(new_password)
        with database(write=True) as db:
            used = db.execute("DELETE FROM invites WHERE token=? AND user_id=? AND expires>?",
                              (invite, user["id"], int(time.time())))
            changed = db.execute("UPDATE users SET password=?,activation=0 WHERE id=? AND activation=1 AND password=?",
                                 (replacement, user["id"], user["password"]))
            if not used.rowcount or not changed.rowcount:
                raise ApiError(401, "invalid_code")
            db.execute("DELETE FROM sessions WHERE user_id=?", (user["id"],))
            return self.sign_in(db, user["id"])

    def register(self, data):
        username, password = credentials(data)
        self.auth_limit("register", 8)
        name = clean({"name": data.get("name") or username}, "name", 2, 32)
        code = data.get("code", "")
        if not isinstance(code, str):
            raise ApiError(400, "invalid_code")
        code = code.strip()
        if code and not re.fullmatch(r"[A-Za-z0-9_-]{43}", code):
            raise ApiError(400, "invalid_code")
        token = digest(code)
        email = None
        email_code = None
        if smtp_settings() is not None:
            if not data.get("email"):
                raise ApiError(400, "email_required")
            email = normalize_email(data.get("email"))
            supplied_code = data.get("email_code")
            if not isinstance(supplied_code, str) or not re.fullmatch(r"[0-9]{6}", supplied_code.strip()):
                raise ApiError(400, "code_invalid")
            email_code = supplied_code.strip()
        stored = encode_password(password)
        with database(write=True) as db:
            result = self.create_account(
                db, username, name, stored, token if code else None, email, email_code
            )
        if result is None:
            raise ApiError(400, "code_invalid")
        return result

    def create_account(self, db, username, name, password, invite, email=None, email_code=None):
        now = int(time.time())
        member = self.current_user(db)
        claim = db.execute(
            "SELECT users.id,users.name,users.password FROM invites JOIN users ON users.id=invites.user_id "
            "WHERE invites.token=? AND invites.expires>?", (invite, now)
        ).fetchone() if invite else None
        generic = invite and db.execute(
            "SELECT 1 FROM registration_invites WHERE token=? AND expires>?", (invite, now)
        ).fetchone()
        if invite and not claim and not generic:
            raise ApiError(400, "invalid_code")
        if claim and claim["password"]:
            raise ApiError(400, "invalid_code")
        existing = claim or (member if member and not member["password"] else None)
        if username == SUPER_ADMIN or (username == OWNER and (existing is None or existing["name"].lower() != OWNER)):
            raise ApiError(409, "username_taken")
        if db.execute("SELECT 1 FROM users WHERE username=?", (username,)).fetchone():
            raise ApiError(409, "username_taken")
        if existing is None and db.execute("SELECT 1 FROM users WHERE name=? COLLATE NOCASE", (name,)).fetchone():
            raise ApiError(409, "name_taken")
        if email:
            if not self.check_email_code(db, email, email_code):
                return None
            taken = db.execute(
                "SELECT 1 FROM users WHERE email=? AND id<>?",
                (email, existing["id"] if existing else 0),
            ).fetchone()
            if taken:
                raise ApiError(409, "email_taken")
        if existing:
            user_id = existing["id"]
            if email:
                db.execute(
                    "UPDATE users SET username=?,password=?,invited=1,email=?,email_verified=1 WHERE id=?",
                    (username, password, email, user_id),
                )
            else:
                db.execute(
                    "UPDATE users SET username=?,password=?,invited=1 WHERE id=?",
                    (username, password, user_id),
                )
            db.execute("DELETE FROM invites WHERE user_id=?", (user_id,))
        else:
            user_id = db.execute(
                "INSERT INTO users(name,username,password,invited,email,email_verified) VALUES (?,?,?,?,?,?)",
                (name, username, password, int(bool(generic)), email, int(bool(email))),
            ).lastrowid
        if generic:
            db.execute("DELETE FROM registration_invites WHERE token=?", (invite,))
        return self.sign_in(db, user_id)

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
        f"SELECT topics.title,topics.root,topics.board,posts.id,posts.body,posts.created,{PUBLIC_AUTHOR} "
        "FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
        "WHERE topics.key=? AND posts.approved=1",
        (key,),
    ).fetchone()
    if topic is None:
        raise ApiError(404, "missing")
    return topic


def session_cookie(value, age):
    return f"{SESSION}={value}; Max-Age={age}; Path=/; Secure; HttpOnly; SameSite=Strict"


def moderation_rows(db):
    return [dict(row) for row in db.execute(
        "SELECT posts.id,posts.thread,topics.title,topics.board,users.name,posts.body,posts.created "
        "FROM posts JOIN users ON users.id=posts.author "
        "LEFT JOIN topics ON topics.key=posts.thread "
        "WHERE posts.approved=0 ORDER BY posts.id LIMIT 100"
    )]


def admin(action, value):
    with database(write=action != "pending") as db:
        if action == "invite":
            if value is None:
                print(issue_registration_invite(db))
                return
            name = clean({"name": value}, "name", 2, 32)
            db.execute("INSERT OR IGNORE INTO users(name,invited) VALUES (?,1)", (name,))
            user = db.execute("SELECT id,password FROM users WHERE name=?", (name,)).fetchone()
            if user["password"]:
                raise SystemExit("This member already has a password.")
            db.execute("DELETE FROM invites WHERE expires<=?", (int(time.time()),))
            code = secrets.token_urlsafe(32)
            db.execute("INSERT INTO invites VALUES (?,?,?)", (digest(code), user["id"], int(time.time()) + 86400))
            print(code)
        elif action == "pending":
            for row in moderation_rows(db):
                print(json.dumps(row, ensure_ascii=False))
        elif action == "grant-admin":
            db.execute("INSERT OR IGNORE INTO users(name,invited) VALUES (?,1)", (value,))
            db.execute("UPDATE users SET moderator=max(moderator,1) WHERE name=?", (value,))
        else:
            status = {"approve": 1, "hide": -1}[action]
            if db.execute("UPDATE posts SET approved=? WHERE id=?", (status, int(value))).rowcount != 1:
                raise SystemExit("Post ID not found.")


def bootstrap_super_admin():
    temporary = sys.stdin.readline(129).rstrip("\r\n")
    if not 1 <= len(temporary) <= 128:
        raise SystemExit("Pass the initial password on standard input.")
    stored = encode_password(temporary.encode())
    code = secrets.token_urlsafe(32)
    with database(write=True) as db:
        user = db.execute("SELECT id,username,moderator,activation FROM users WHERE username=? OR name=? COLLATE NOCASE",
                          (SUPER_ADMIN, "ObjectNotFound")).fetchone()
        if user:
            if user["username"] != SUPER_ADMIN or user["moderator"] != 2 or not user["activation"]:
                raise SystemExit("The super-admin name is already assigned.")
            user_id = user["id"]
            db.execute("UPDATE users SET password=? WHERE id=?", (stored, user_id))
            db.execute("DELETE FROM invites WHERE user_id=?", (user_id,))
        else:
            user_id = db.execute(
                "INSERT INTO users(name,username,password,moderator,activation) VALUES (?,?,?,2,1)",
                ("ObjectNotFound", SUPER_ADMIN, stored),
            ).lastrowid
        db.execute("INSERT INTO invites VALUES (?,?,?)", (digest(code), user_id, int(time.time()) + 86400))
    print(code)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["serve", "invite", "pending", "approve", "hide", "grant-admin", "bootstrap-admin"])
    parser.add_argument("value", nargs="?")
    args = parser.parse_args()
    initialize()
    if args.action == "bootstrap-admin":
        bootstrap_super_admin()
        return
    if args.action != "serve":
        if args.action not in ("pending", "invite") and args.value is None:
            parser.error("This command requires a value.")
        admin(args.action, args.value)
        return
    key = os.environ.get("COMMUNITY_PROXY_KEY", "")
    if len(key) < 32:
        raise SystemExit("Set COMMUNITY_PROXY_KEY to a random secret of at least 32 characters.")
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
