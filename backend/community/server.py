import argparse
import hashlib
import hmac
import json
import os
import re
import secrets
import smtplib
import ssl
import sqlite3
import sys
import time
import reader
import unicodedata
from bisect import bisect_right
from contextlib import contextmanager
from email.message import EmailMessage
from email.utils import formatdate, make_msgid
from http.client import HTTPConnection, HTTPException
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from threading import BoundedSemaphore
from urllib.parse import parse_qs, unquote, urlencode, urlsplit

# Installed beside this script, shared from backend/ in the source tree.
sys.path.append(str(Path(__file__).resolve().parents[1]))
from sakura_metrics import BoundedServer, Connection, Metrics, ReadSlots, acquire, measured

DB = Path(os.environ.get("COMMUNITY_DB", "community.sqlite3"))
SESSION = "__Host-sakura-community"
SESSION_AGE = 30 * 86400
SESSION_MAX_AGE = 90 * 86400
RENEW_WINDOW = 7 * 86400
KEY = r"(?:blog|reading):[a-z0-9-]{1,100}|forum:[0-9a-f]{32}"
LIMIT = 24
BOARDS = ("general", "technology", "essays", "short-fiction", "chinese-fables")
PASSWORD_WORKERS = BoundedSemaphore(2)
ASSISTANT_WORKERS = ReadSlots(2)
PUBLIC_READERS = BoundedSemaphore(12)
USERNAME = r"[a-z0-9][a-z0-9_]{2,23}"
OWNER = "sakuraobjectnotfound"
SUPER_ADMIN = "objectnotfound"
EMAIL_CODE_AGE = 10 * 60
EMAIL_CODE_ATTEMPTS = 5
EMAIL_PATTERN = re.compile(r"[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}")
PUBLIC_AUTHOR = (
    "users.name,users.invited,users.id AS author_id,users.moderator,users.delegated,"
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
CREATE INDEX IF NOT EXISTS posts_parent ON posts(parent) WHERE parent IS NOT NULL AND approved=1;
CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT, post INTEGER NOT NULL REFERENCES posts(id),
  reporter INTEGER NOT NULL REFERENCES users(id), revision INTEGER NOT NULL,
  reason TEXT NOT NULL, created INTEGER NOT NULL, UNIQUE(post, reporter, revision)
);
CREATE INDEX IF NOT EXISTS reports_post ON reports(post);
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
CREATE TABLE IF NOT EXISTS forum_receipts (
  author INTEGER NOT NULL REFERENCES users(id), token TEXT NOT NULL, post INTEGER NOT NULL REFERENCES posts(id),
  PRIMARY KEY(author,token)
);
CREATE TABLE IF NOT EXISTS topic_answers (
  root INTEGER PRIMARY KEY REFERENCES posts(id), post INTEGER NOT NULL REFERENCES posts(id)
);
CREATE TABLE IF NOT EXISTS registration_invites (
  token TEXT PRIMARY KEY, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS staff_log (
  id INTEGER PRIMARY KEY, actor INTEGER NOT NULL REFERENCES users(id), action TEXT NOT NULL,
  target INTEGER REFERENCES users(id), at INTEGER NOT NULL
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
    db = sqlite3.connect(DB, timeout=5, factory=Connection)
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
                "delegated": "INTEGER NOT NULL DEFAULT 0", "suspended": "INTEGER NOT NULL DEFAULT 0",
                "access_version": "INTEGER NOT NULL DEFAULT 0", "bound_invite_hash": "TEXT",
                "activation": "INTEGER NOT NULL DEFAULT 0",
                "email": "TEXT", "email_verified": "INTEGER NOT NULL DEFAULT 0",
            }),
            ("registration_invites", {"reference": "TEXT", "issuer": "INTEGER REFERENCES users(id)"}),
            ("posts", {"revision": "INTEGER NOT NULL DEFAULT 0", "edited": "INTEGER",
                       "parent_revision": "INTEGER"}),
            ("topics", {"board": "TEXT NOT NULL DEFAULT 'general'"}),
            ("sessions", {"created": "INTEGER NOT NULL DEFAULT 0"}),
        ):
            existing = {row["name"] for row in db.execute(f"PRAGMA table_info({table})")}
            for column, definition in columns.items():
                if column not in existing:
                    db.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")
        db.execute("UPDATE registration_invites SET reference=lower(hex(randomblob(12))) WHERE reference IS NULL")
        db.execute("CREATE UNIQUE INDEX IF NOT EXISTS registration_reference ON registration_invites(reference)")
        db.execute("CREATE UNIQUE INDEX IF NOT EXISTS users_username ON users(username)")
        db.execute("CREATE INDEX IF NOT EXISTS topics_by_board ON topics(board, root)")
        db.execute("CREATE INDEX IF NOT EXISTS topics_by_root ON topics(root)")
        db.execute("CREATE UNIQUE INDEX IF NOT EXISTS users_email ON users(email) WHERE email IS NOT NULL")
        db.execute("UPDATE users SET invited=1 WHERE password IS NULL")
        pending = db.execute(
            "SELECT posts.id,body,title FROM posts LEFT JOIN topics ON topics.root=posts.id WHERE approved=0"
        ).fetchall()
        for post in pending:
            status = -1 if blocked(post["body"], post["title"] or "") else 1
            db.execute("UPDATE posts SET approved=? WHERE id=?", (status, post["id"]))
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


def verification_message(sender, email, code, purpose, lang):
    if purpose not in ("register", "bind") or lang not in ("zh", "en") or not re.fullmatch(r"[0-9]{6}", code):
        raise ValueError("Invalid verification message parameters")
    binding = purpose == "bind"
    minutes = EMAIL_CODE_AGE // 60
    if lang == "zh":
        title = "绑定邮箱验证码" if binding else "注册验证码"
        instruction = ("请回到个人中心，在绑定邮箱时输入下方验证码。" if binding else
                       "请回到注册页面，在「邮箱验证码」一栏输入下方数字。")
        expiry = f"验证码 {minutes} 分钟内有效，仅可使用一次。请勿转发或告诉他人。"
        help_text = "如果你没有申请绑定邮箱，请忽略这封邮件。" if binding else "如果你没有申请注册，请忽略这封邮件。"
        link_label = "打开个人中心" if binding else "打开注册页面"
    else:
        title = "Code to link your email" if binding else "Registration code"
        instruction = ("Return to your account settings and enter this code to link your email address." if binding else
                       "Enter this code in the email verification field on the registration form.")
        expiry = f"This code expires in {minutes} minutes and works once. Keep it private."
        help_text = ("If you did not ask to link this address, ignore this email." if binding else
                     "If you did not try to register, ignore this email.")
        link_label = "Open account settings" if binding else "Open registration"
    site = "https://objectnotfound.top"
    url = site + ("/zh/" if lang == "zh" else "/") + "account/" + ("#account" if binding else "?view=register#account")
    message = EmailMessage()
    message["Subject"] = f"objectnotfound · {title}"
    message["From"] = sender
    message["To"] = email
    message["Date"] = formatdate(localtime=False, usegmt=True)
    message["Message-ID"] = make_msgid(domain="objectnotfound.top")
    message["Auto-Submitted"] = "auto-generated"
    message.set_content(f"{instruction}\n\n{code}\n\n{expiry}\n\n{link_label}\n{url}\n\n{help_text}\n",
                        cte="quoted-printable")
    # No remote images, tracking links, email addresses or tokens in the account URL.
    language = "zh-CN" if lang == "zh" else "en"
    message.add_alternative(f"""<!doctype html>
<html lang="{language}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f5f3ec;color:#1f2629;font:16px/1.65 Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background:#fffefa;border:1px solid #dedbd1;border-top:4px solid #a33826">
<tr><td style="padding:26px 22px;text-align:left">
<strong style="font:700 20px Georgia,serif;color:#a33826">objectnotfound</strong>
<h1 style="font-size:23px;line-height:1.3;margin:20px 0 12px">{title}</h1>
<p style="margin:0 0 18px">{instruction}</p>
<div dir="ltr" style="padding:16px 0;background:#f0f3ed;color:#22463a;text-align:center;font:700 32px/1.3 monospace;letter-spacing:5px">{code}</div>
<p style="font-size:15px">{expiry}</p>
<a href="{url}" style="color:#922e1d;text-decoration:underline">{link_label}</a>
<p style="border-top:1px solid #dedbd1;padding-top:14px;margin:20px 0 0;color:#5b605e;font-size:14px">{help_text}</p>
</td></tr></table></td></tr></table></body></html>""", subtype="html", cte="quoted-printable")
    return message


def send_email_code(email, code, purpose, lang):
    settings = smtp_settings()
    if settings is None:
        raise ApiError(503, "email_unavailable")
    message = verification_message(settings["sender"], email, code, purpose, lang)
    context = ssl.create_default_context()
    try:
        if settings["ssl"]:
            with smtplib.SMTP_SSL(settings["host"], settings["port"], timeout=8, context=context) as server:
                if settings["user"]:
                    server.login(settings["user"], settings["password"])
                server.send_message(message)
        else:
            with smtplib.SMTP(settings["host"], settings["port"], timeout=8) as server:
                server.ehlo()
                if settings["starttls"]:
                    server.starttls(context=context)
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


# Match targeted abuse and explicit solicitations while allowing discussion of the subjects.
CONTENT_RULES = {
    "insult": r"傻[逼屄]|[操肏]你[妈媽]|你[这个個是]*(?:废物|廢物|畜生)|去死吧|\b(?:fuck you|you(?:'re| are)? (?:an? )?(?:idiot|moron|piece of shit))\b",
    "threat": r"(?:我要|我会|我會|一起)(?:杀了|殺了|砍死|弄死)你|\bi(?:'ll| will) (?:kill|shoot) you\b",
    "explicit": r"(?:色情|成人视频|成人影片|裸聊)(?:资源|資源|下载|下載|链接|連結|加群)|\b(?:download|watch|share) (?:free )?porn(?:ography)?\b",
    "piracy": r"(?:求|提供|分享)(?:盗版|盜版|破解软件|破解軟體)|(?:盗版|盜版)(?:下载|下載|资源|資源|链接|連結)[:：]?\s*(?:https?://|加群|私聊|私信)|\b(?:download|share) (?:pirated (?:copies|movies|software)|cracked software)\b",
}
CHECKS = [(code, re.compile(pattern)) for code, pattern in CONTENT_RULES.items()]

def blocked(*parts):
    for part in parts:
        normalized = unicodedata.normalize("NFKC", part).casefold()
        normalized = "".join(ch for ch in normalized if unicodedata.category(ch) != "Cf")
        normalized = re.sub(r"(?<=[\u3400-\u9fff])[\s._·-]+(?=[\u3400-\u9fff])", "", normalized)
        normalized = " ".join(normalized.split())
        for code, pattern in CHECKS:
            if pattern.search(normalized):
                return "content_" + code
    return None


def check_content(*parts):
    issue = blocked(*parts)
    if issue:
        raise ApiError(422, issue)


REPORT_REASONS = ("spam", "harassment", "rights", "unsafe", "privacy", "other")


def handle_report(db, user, data, *, resolve):
    post, revision = data.get("id"), data.get("revision")
    if type(post) is not int or not 0 < post < 2**63 or type(revision) is not int:
        raise ApiError(400, "invalid")
    if resolve and not manager(user):
        raise ApiError(403, "forbidden")
    row = db.execute("SELECT author,revision FROM posts WHERE id=? AND approved=1", (post,)).fetchone()
    if row is None:
        raise ApiError(404, "missing")
    if revision != row["revision"]:
        raise ApiError(409, "stale")
    if resolve:
        if user["moderator"] != 2 and db.execute("SELECT moderator FROM users WHERE id=?", (row["author"],)).fetchone()[0]:
            raise ApiError(403, "forbidden")
        through = data.get("through")
        if type(through) is not int or not 0 < through < 2**63:
            raise ApiError(400, "invalid")
        # Keep reports received since the moderator opened this list.
        db.execute("DELETE FROM reports WHERE post=? AND id<=?", (post, through))
        staff_log(db, user, "resolve", row["author"])
        return
    reason = data.get("reason")
    if reason not in REPORT_REASONS or user["id"] == row["author"]:
        raise ApiError(400, "invalid")
    if db.execute("SELECT 1 FROM reports WHERE post=? AND reporter=? AND revision=?",
                  (post, user["id"], revision)).fetchone():
        return
    limit(db, f"user:{user['id']}", "report", 12, 3600)
    db.execute("INSERT INTO reports(post,reporter,revision,reason,created) VALUES (?,?,?,?,?)",
               (post, user["id"], revision, reason, int(time.time())))


def change_entry(db, user, action, data):
    post_id, revision = data.get("id"), data.get("revision")
    if type(post_id) is not int or not 0 < post_id < 2**63 or type(revision) is not int or revision < 0:
        raise ApiError(400, "invalid")
    row = db.execute(
        "SELECT posts.author,posts.revision,posts.approved,posts.edited,posts.body,topics.root,topics.title,"
        "root.approved AS topic_status FROM posts "
        "LEFT JOIN topics ON topics.key=posts.thread LEFT JOIN posts root ON root.id=topics.root "
        "WHERE posts.id=? AND posts.approved IN (1,-2)", (post_id,)
    ).fetchone()
    if row is None or (row["approved"] == -2 and (
        action != "delete" or row["revision"] != revision + 1 or
        (row["author"] != user["id"] and not manager(user))
    )):
        raise ApiError(404, "missing")
    if action != "delete" and row["topic_status"] is not None and row["topic_status"] != 1:
        raise ApiError(409, "closed")
    if row["author"] != user["id"]:
        if user["moderator"] != 2:
            if not manager(user) or action != "delete" or db.execute(
                "SELECT moderator FROM users WHERE id=?", (row["author"],)
            ).fetchone()[0]:
                raise ApiError(403, "forbidden")
    # The response may have been lost after commit. Only acknowledge the exact
    # next state, after checking permissions. Never repeat a moderation action.
    if row["approved"] == -2:
        return row["edited"]
    if row["revision"] != revision:
        if (action == "edit" and row["revision"] == revision + 1 and
                row["body"] == clean(data, "body", 1, 3000) and
                (row["root"] != post_id or row["title"] == clean(data, "title", 2, 100))):
            return row["edited"]
        raise ApiError(409, "stale")
    if row["author"] != user["id"]:
        staff_log(db, user, action, row["author"])
    limit(db, f"user:{user['id']}", "edit_post", 120, 600)
    if action == "delete":
        body, title, status = "", "", -2
        db.execute("DELETE FROM reports WHERE post=?", (post_id,))
    else:
        body = clean(data, "body", 1, 3000)
        title = clean(data, "title", 2, 100) if row["root"] == post_id else ""
        check_content(title, body)
        status = 1
    edited = int(time.time())
    db.execute("UPDATE posts SET body=?,approved=?,edited=?,revision=revision+1 WHERE id=?",
               (body, status, edited, post_id))
    db.execute("DELETE FROM topic_answers WHERE post=? OR (root=? AND ?=-2)", (post_id, post_id, status))
    if row["root"] == post_id:
        db.execute("UPDATE topics SET title=? WHERE root=?", (title, post_id))
    return edited


# A removed topic stays reachable while it has published replies.
VISIBLE_TOPIC = ("(posts.approved=1 OR (posts.approved=-2 AND EXISTS "
                 "(SELECT 1 FROM posts AS replies WHERE replies.thread=topics.key AND replies.approved=1)))")


def replies_to_me(db, user):
    if user is None:
        raise ApiError(401, "login")
    member = user["id"]
    # Start from this account's posts, including article discussions. A reply
    # can qualify through both its parent and topic, so deduplicate before LIMIT.
    rows = db.execute(
        "WITH mine AS (SELECT id,thread FROM posts WHERE author=? AND approved=1), "
        "incoming AS ("
        "SELECT p.id FROM mine m JOIN posts p ON p.parent=m.id AND p.thread=m.thread WHERE p.approved=1 "
        "UNION SELECT p.id FROM mine m JOIN topics t ON t.root=m.id "
        "JOIN posts p ON p.thread=t.key WHERE p.approved=1) "
        "SELECT p.id,p.thread AS key,p.created,u.name,substr(p.body,1,168) AS excerpt,t.board,t.title,"
        "(parent.author IS ?) AS direct FROM incoming i JOIN posts p ON p.id=i.id "
        "JOIN users u ON u.id=p.author LEFT JOIN topics t ON t.key=p.thread "
        "LEFT JOIN posts root ON root.id=t.root "
        "LEFT JOIN posts parent ON parent.id=p.parent AND parent.thread=p.thread AND parent.approved=1 "
        "WHERE p.author!=? AND (t.root IS NULL OR root.approved=1) ORDER BY p.id DESC LIMIT 20",
        (member, member, member))
    return {"member": member, "items": [dict(r) for r in rows]}


def search_text(value):
    return " ".join(unicodedata.normalize("NFKC", value).replace("\ufeff", " ").split()).lower()


def matching_reply(db, thread, query):
    row = db.execute(
        "SELECT p.id, p.body FROM posts p LEFT JOIN topics t ON t.key=p.thread "
        "WHERE p.thread=? AND p.approved=1 AND (t.root IS NULL OR p.id!=t.root) "
        "AND instr(search_text(p.body),?) ORDER BY p.id DESC LIMIT 1", (thread, query)
    ).fetchone()
    if row:
        body = " ".join(row["body"].replace("\ufeff", " ").split())
        # Normalization can expand ligatures or compose accented letters. Locate
        # the hit in the original spelling instead of slicing by a folded offset.
        offset = search_text(body).find(query)
        hit = bisect_right(range(len(body)+1), offset, key=lambda n: len(search_text(body[:n]))) - 1
        start = max(0, hit - 32)
        return {"id": row["id"], "excerpt": ("…" if start else "") + body[start:start+168]}


def browse_topics(db, params, before):
    board = params.get("board", [""])[0]
    query = params.get("q", [""])[0].strip()
    order = params.get("view", ["new"])[0]
    if (board and board not in BOARDS) or len(query) > 100 or order not in ("new", "active", "waiting", "solved"):
        raise ApiError(400, "invalid")
    if query:
        query = search_text(query)
        db.create_function("search_text", 1, search_text, deterministic=True)
    include = bool(query) and params.get("scope", ["all"])[0] == "all"
    if "threads" in params:
        keys = params["threads"][0].split(",")
        if len(keys) > 60 or any(not re.fullmatch(r"(blog|reading):[a-z0-9-]{1,100}", k) for k in keys):
            raise ApiError(400, "invalid")
        marks = ",".join("?" for _ in keys)
        rows = db.execute(
            f"WITH messages AS (SELECT thread,author,created,moderator FROM posts JOIN users ON users.id=posts.author "
            f"WHERE approved=1 AND thread IN ({marks})), "
            "writers AS (SELECT thread,author,moderator,count(*) AS n,min(created) AS first,max(created) AS last "
            "FROM messages GROUP BY thread,author) SELECT thread,sum(n) AS replies,max(last) AS last_at,"
            "count(CASE WHEN moderator!=2 THEN 1 END) AS readers,"
            "min(CASE WHEN moderator!=2 THEN first END) AS first_reply,"
            "count(CASE WHEN moderator!=2 AND n>1 THEN 1 END) AS repeat_writers,"
            "count(CASE WHEN moderator!=2 AND first/86400!=last/86400 THEN 1 END) AS returning_readers "
            "FROM writers GROUP BY thread", keys)
        counts = {r["thread"]: dict(r) for r in rows}
        matches = {}
        if include:
            for thread in counts:
                match = matching_reply(db, thread, query)
                if match:
                    matches[thread] = match
        return {"counts": counts, "matches": matches}
    conditions = [VISIBLE_TOPIC]
    values = []
    if board:
        conditions.append("topics.board=?")
        values.append(board)
    if query:
        search = "instr(search_text(topics.title),?) OR instr(search_text(posts.body),?)"
        values.extend((query, query))
        if include:
            search += (" OR EXISTS(SELECT 1 FROM posts p WHERE p.thread=topics.key AND p.approved=1 "
                       "AND p.id!=topics.root AND instr(search_text(p.body),?))")
            values.append(query)
        conditions.append("posts.approved=1 AND (" + search + ")")
    if order == "waiting":
        conditions.append("posts.approved=1 AND replies.total IS NULL")
    if order == "solved":
        conditions.append("posts.approved=1 AND answer.id IS NOT NULL")
    cursor = "coalesce(replies.latest,topics.root)" if order == "active" else "topics.root"
    conditions.append(cursor + "<?")
    result = page(db.execute(
        "WITH replies AS (SELECT p.thread,count(*) AS total,max(p.id) AS latest,max(p.created) AS last_at "
        "FROM posts p JOIN topics t ON p.thread=t.key WHERE p.approved=1 AND p.id!=t.root GROUP BY p.thread) "
        f"SELECT topics.key,topics.title,topics.board,posts.id,posts.approved=-2 AS deleted,posts.created,posts.edited,posts.revision,{PUBLIC_AUTHOR},"
        "coalesce(replies.total,0) AS replies,coalesce(replies.last_at,posts.created) AS last_at,"
        "coalesce(replies.latest,topics.root) AS last_id,"
        "answer.id AS answer FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
        "LEFT JOIN replies ON replies.thread=topics.key LEFT JOIN topic_answers a ON a.root=topics.root "
        "LEFT JOIN posts answer ON answer.id=a.post AND answer.approved=1 "
        f"WHERE {' AND '.join(conditions)} ORDER BY {cursor} DESC LIMIT ?", (*values, before, LIMIT + 1)
    ).fetchall())
    if include:
        for item in result["items"]:
            match = matching_reply(db, item["key"], query)
            if match:
                item["match"] = match
    if result["before"] and order == "active":
        result["before"] = result["items"][-1]["last_id"]
    return result


def mark_answer(db, user, data):
    post = data.get("id")
    if type(post) is not int or not 0 < post < 2**63 or type(data.get("selected")) is not bool:
        raise ApiError(400, "invalid")
    row = db.execute(
        "SELECT t.root,root.author,p.revision FROM topics t JOIN posts root ON t.root=root.id "
        "JOIN posts p ON t.key=p.thread WHERE p.id=? AND p.id!=root.id AND root.approved=1 "
        "AND p.approved=1 AND t.board='technology'", (post,)
    ).fetchone()
    if not row or row["author"] != user["id"]:
        raise ApiError(403, "forbidden")
    if row["revision"] != data.get("revision"):
        raise ApiError(409, "stale")
    current = db.execute("SELECT post FROM topic_answers WHERE root=?", (row["root"],)).fetchone()
    expected = data.get("expected", None if data["selected"] else post)
    if (expected is not None and type(expected) is not int) or expected != (current["post"] if current else None):
        raise ApiError(409, "answer_changed")
    limit(db, f"user:{user['id']}", "answer", 60, 600)
    if data["selected"]:
        db.execute("INSERT OR REPLACE INTO topic_answers(root,post) VALUES (?,?)", (row["root"], post))
    else:
        db.execute("DELETE FROM topic_answers WHERE root=? AND post=?", (row["root"], post))


def read_thread(db, key, params, before, user):
    topic = find_topic(db, key)
    try:
        target = int(params.get("focus", ["0"])[0])
        since = int(params.get("after", ["0"])[0])
        if not 0 <= target < 2**63 or not 0 <= since < 2**63:
            raise ValueError
    except ValueError as error:
        raise ApiError(400, "invalid") from error
    root_id = topic["root"] if topic else 0
    viewer = user["id"] if user else None
    reported = ("EXISTS(SELECT 1 FROM reports r WHERE r.post=posts.id AND r.revision=posts.revision "
                "AND r.reporter=?) AS reported")
    others = viewer if params.get("others") == ["1"] else None
    if "after" in params and params.get("batch") != ["1"]:
        hits = db.execute("SELECT count(*) AS total,min(id) AS first FROM posts WHERE thread=? AND approved=1 "
                          "AND id>? AND id!=? AND author IS NOT ?", (key, since, root_id, others)).fetchone()
        return {"new": hits["total"], "first": hits["first"], "closed": bool(topic and topic["deleted"])}
    base = (
        f"SELECT posts.id,posts.revision,posts.edited,posts.body,posts.created,{PUBLIC_AUTHOR},{reported},"
        "reply_user.name AS reply_to,parent.id AS parent,substr(parent.body,1,88) AS excerpt,"
        "(parent.revision > posts.parent_revision) AS parent_changed,"
        "(posts.parent IS NOT NULL AND parent.id IS NULL) AS parent_removed FROM posts "
        "JOIN users ON users.id=posts.author "
        "LEFT JOIN posts AS parent ON parent.id=posts.parent AND parent.approved=1 AND parent.thread=posts.thread "
        "LEFT JOIN users AS reply_user ON reply_user.id=parent.author "
        "WHERE posts.thread=? AND posts.approved=1 AND posts.id!=? "
    )
    if "after" in params:
        rows = db.execute(base + " AND posts.id>? AND posts.author IS NOT ? ORDER BY posts.id LIMIT ?",
                          (viewer, key, root_id, since, others, LIMIT + 1)).fetchall()
        return {"items": [public_entry(r) for r in rows[:LIMIT]], "more": len(rows) > LIMIT,
                "closed": bool(topic and topic["deleted"])}
    latest = db.execute("SELECT max(id) FROM posts WHERE thread=? AND approved=1", (key,)).fetchone()[0]
    result = {"latest": latest or 0}
    if topic:
        item = public_entry(topic)
        if not item["deleted"]:
            item["reported"] = bool(db.execute(
                "SELECT 1 FROM reports WHERE post=? AND reporter=? AND revision=?",
                (root_id, viewer, topic["revision"])).fetchone())
            row = db.execute("SELECT post,users.name,substr(p.body,1,70) AS excerpt FROM topic_answers a "
                             "JOIN posts p ON p.id=a.post JOIN users ON users.id=p.author "
                             "WHERE root=? AND p.approved=1", (root_id,)).fetchone()
            item["answer"] = row["post"] if row else None
            if row:
                item["answer_preview"] = dict(row)
        result["topic"] = item
    if target:
        focused = db.execute(base + " AND posts.id=?", (viewer, key, root_id, target)).fetchone()
        result["focus"] = public_entry(focused) if focused else None
        if target == root_id and not topic["deleted"]:
            result["focus"] = result["topic"]
        if params.get("single") == ["1"]:
            return result
        if focused:
            # Include nearby follow-ups as well as the messages that preceded the link.
            newer = db.execute(
                "SELECT id FROM posts WHERE thread=? AND approved=1 AND id>? ORDER BY id LIMIT 8",
                (key, target)).fetchall()
            before = (newer[-1]["id"] if newer else target) + 1
    result.update(page(db.execute(base + " AND posts.id<? ORDER BY posts.id DESC LIMIT ?",
                                  (viewer, key, root_id, before, LIMIT + 1)).fetchall()))
    return result


def previous_receipt(db, member, token, path, data):
    row = db.execute(
        "SELECT p.id,p.thread AS key,p.body,p.parent,p.parent_revision,t.root,t.title,t.board "
        "FROM forum_receipts r JOIN posts p ON p.id=r.post "
        "LEFT JOIN topics t ON t.key=p.thread WHERE r.author=? AND r.token=? AND p.approved=1",
        (member, token)).fetchone()
    if row is None:
        raise ApiError(409, "submission_removed")
    # Account-bound drafts are cleared on success. Compare the visible state,
    # without storing another copy of the original text after edits or removal.
    # Older clients without member use the token alone to look up a receipt.
    if "member" in data:
        if row["id"] == row["root"]:
            same = (path == "/topics" and row["board"] == data.get("board", "general") and
                    row["title"] == clean(data, "title", 2, 100))
        else:
            same = (path == "/posts/" + row["key"] and row["parent"] == data.get("parent") and
                    (row["parent"] is None or row["parent_revision"] == data.get("parent_revision", 0)))
        if not same or row["body"] != clean(data, "body", 1, 3000):
            raise ApiError(409, "submission_changed")
    return {"published": True, "id": row["id"], "key": row["key"], "board": row["board"]}


def insert_post(db, key, user, body, parent=None, parent_revision=0):
    if parent is not None:
        original = db.execute("SELECT revision FROM posts WHERE id=? AND thread=? AND approved=1",
                              (parent, key)).fetchone()
        if not original:
            raise ApiError(404, "missing")
        if type(parent_revision) is not int or original["revision"] != parent_revision:
            raise ApiError(409, "parent_changed")
    return db.execute(
        "INSERT INTO posts(thread,author,parent,parent_revision,body,created,approved) VALUES (?,?,?,?,?,?,1)",
        (key, user, parent, parent_revision if parent else None, body, int(time.time())),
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
        f"SELECT users.id AS member,users.username,users.email,(users.password IS NULL) AS setup,{PUBLIC_AUTHOR} "
        "FROM users WHERE id=?", (user_id,)
    ).fetchone())


def response_language(text, fallback):
    # Short technology names such as "Spring Boot" keep the page language.
    if re.search(r"[\u3400-\u9fff]", text):
        return "zh"
    if len(re.findall(r"\b[a-zA-Z]{2,}\b", text)) >= 3 or re.match(r"^(?:what|how|why|when|who)\b", text, re.I):
        return "en"
    return fallback


def require_moderator(user):
    if user is None or not user["moderator"]:
        raise ApiError(403, "forbidden")


def manager(user):
    return bool(user and (user["moderator"] == 2 or (user["moderator"] == 1 and user["delegated"])))


def staff_log(db, user, action, target=None):
    db.execute("INSERT INTO staff_log(actor,action,target,at) VALUES (?,?,?,?)",
               (user["id"], action, target, int(time.time())))


def staff_read(db, user, path, params, before):
    require_moderator(user)
    if path == "/admin/invites":
        rows = db.execute(
            "SELECT rowid AS id,reference,expires,issuer FROM registration_invites "
            "WHERE expires>? AND (?=2 OR issuer=?) AND rowid<? ORDER BY rowid DESC LIMIT ?",
            (int(time.time()), user["moderator"], user["id"], before, LIMIT+1)
        )
        return page(rows.fetchall())
    if not manager(user):
        raise ApiError(403, "forbidden")
    if path == "/admin/log":
        if user["moderator"] != 2:
            raise ApiError(403, "forbidden")
        rows = db.execute("SELECT id,actor,target,action,at FROM staff_log WHERE id<? ORDER BY id DESC LIMIT ?",
                          (before, LIMIT+1))
        return page(rows.fetchall())
    if path != "/admin/users":
        raise ApiError(404, "missing")
    search = params.get("q", [""])[0].strip()
    if len(search) > 64:
        raise ApiError(400, "invalid")
    rows = db.execute(
        "SELECT id,name,moderator,delegated,suspended,access_version AS version,invited,"
        "(bound_invite_hash IS NOT NULL) AS bound_invite,"
        "(SELECT count(*) FROM posts WHERE author=users.id AND approved=1) AS contributions "
        "FROM users WHERE activation=0 AND password IS NOT NULL AND id<? "
        "AND (instr(lower(name),lower(?))>0 OR CAST(id AS TEXT)=?) ORDER BY id DESC LIMIT ?",
        (before, search, search.lstrip("#"), LIMIT+1)
    ).fetchall()
    return page(rows)


def staff_write(db, user, path, data):
    require_moderator(user)
    if path == "/admin/revoke":
        ref = clean(data, "reference", 24, 24)
        removed = db.execute("DELETE FROM registration_invites WHERE reference=? AND (?=2 OR issuer=?)",
                             (ref, user["moderator"], user["id"]))
        if not removed.rowcount:
            raise ApiError(404, "missing")
        staff_log(db, user, "revoke_invite")
        return
    if not manager(user) or path != "/admin/access":
        raise ApiError(403, "forbidden")
    member, action, version = data.get("id"), data.get("action"), data.get("version")
    if (type(member) is not int or not 0 < member < 2**63 or type(version) is not int
            or action not in ("grant", "remove", "suspend", "restore", "bind_invite", "unbind_invite")):
        raise ApiError(400, "invalid")
    target = db.execute(
        "SELECT id,moderator,suspended,access_version,invited,bound_invite_hash FROM users WHERE id=? AND activation=0 AND password IS NOT NULL",
        (member,)
    ).fetchone()
    if not target:
        raise ApiError(404, "missing")
    if member == user["id"] or target["moderator"] == 2:
        raise ApiError(403, "forbidden")
    if version != target["access_version"]:
        raise ApiError(409, "stale")
    limit(db, f"user:{user['id']}", "access", 60, 3600)
    if action in ("bind_invite", "unbind_invite"):
        if user["moderator"] != 2 or target["suspended"]:
            raise ApiError(403, "forbidden")
        bind = action == "bind_invite"
        if (bind and target["invited"]) or (not bind and not target["bound_invite_hash"]):
            raise ApiError(409, "stale")
        # Single-use, immediately consumed. Never add the code to the pool of reusable registrations.
        token = digest(secrets.token_urlsafe(32)) if bind else None
        db.execute("UPDATE users SET invited=?,bound_invite_hash=?,access_version=access_version+1 WHERE id=?",
                   (int(bind), token, member))
        staff_log(db, user, action, member)
        return
    if action in ("grant", "remove"):
        if user["moderator"] != 2 or target["suspended"]:
            raise ApiError(403, "forbidden")
        role = int(action == "grant")
        db.execute("UPDATE users SET moderator=?,delegated=?,access_version=access_version+1 WHERE id=?",
                   (role, role, member))
        if not role:
            db.execute("DELETE FROM registration_invites WHERE issuer=?", (member,))
    else:
        # Revoke a privileged role separately before anyone can suspend that account.
        if target["moderator"]:
            raise ApiError(403, "forbidden")
        db.execute("UPDATE users SET suspended=?,access_version=access_version+1 WHERE id=?",
                   (int(action == "suspend"), member))
    db.execute("DELETE FROM sessions WHERE user_id=?", (member,))
    staff_log(db, user, action, member)


def issue_registration_invite(db, issuer=None):
    now = int(time.time())
    db.execute("DELETE FROM registration_invites WHERE expires<=?", (now,))
    code = secrets.token_urlsafe(32)
    db.execute("INSERT INTO registration_invites(token,expires,reference,issuer) VALUES (?,?,?,?)",
               (digest(code), now + 86400, secrets.token_hex(12), issuer))
    return code


class Server(BoundedServer):
    def __init__(self, address, handler):
        routes = """
            /health /config /session /session/renew /reader /reader/time /reader/topic /reader/bookmark
            /reader/tracking /reader/clear /posts /topics /topics/search /moderation /admin/users /admin/log /admin/invites
            /admin/access /admin/revoke /entry/report /entry/resolve /entry/edit /entry/delete /entry/answer
            /email/code /email/bind /account/name /account/password /login /logout /register
            /activate /invite /assistant /assistant/context
        """
        super().__init__(address, handler, Metrics(routes, 128))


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
        if status == 503 and self.command == "GET":
            self.send_header("Retry-After", "1")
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
            "SELECT users.id,users.name,users.password,users.invited,users.moderator,users.delegated,sessions.expires,sessions.created "
            "FROM sessions JOIN users ON users.id=sessions.user_id "
            "WHERE sessions.token=? AND sessions.expires>? AND users.activation=0 AND users.suspended=0",
            (self.session_token(), int(time.time())),
        ).fetchone()

    def assistant_payload(self, data):
        # Authenticate on each request, including health checks. Never trust roles from the browser.
        with database() as db:
            user = self.current_user(db)
            if not user or not user["password"] or not (user["invited"] or manager(user)):
                raise ApiError(403, "forbidden")
            if data is None:
                return None
            mode = data.get("mode", "ask")
            lang = data.get("lang")
            if lang not in ("zh", "en") or mode not in ("ask", "review", "reply"):
                raise ApiError(400, "invalid")
            visitor = digest("sakura-member-" + str(user["id"]))
            if mode == "ask":
                question = clean(data, "question", 2, 1000)
                return {"question": question, "lang": response_language(question, lang), "visitor": visitor}
            if not manager(user):
                raise ApiError(403, "forbidden")
            post_id, revision = data.get("id"), data.get("revision")
            if type(post_id) is not int or not 0 < post_id < 2**63 or type(revision) is not int:
                raise ApiError(400, "invalid")
            row = db.execute(
                "SELECT posts.body,posts.revision,users.moderator FROM posts "
                "JOIN users ON users.id=posts.author WHERE posts.id=? AND posts.approved=1",
                (post_id,),
            ).fetchone()
            if not row:
                raise ApiError(404, "missing")
            if row["revision"] != revision:
                raise ApiError(409, "stale")
            if row["moderator"] and user["moderator"] != 2:
                raise ApiError(403, "forbidden")
            # Only the stored public text goes to the model. No profile data, session or moderation tools.
            if mode == "reply":
                lang = response_language(row["body"], lang)
            return {"mode": mode, "comment": row["body"], "lang": lang, "visitor": visitor}

    def assistant(self, context=False):
        post = self.command == "POST"
        if context and not post:
            raise ApiError(405, "method")
        data = self.read_json() if post else None
        payload = self.assistant_payload(data)

        if context and payload.get("mode") in ("review", "reply"):
            # Private Worker request, reusing the same role, publication and revision checks.
            return 200, {"comment": payload["comment"], "lang": payload["lang"]}, None
        body = json.dumps(payload, ensure_ascii=False).encode() if post else None
        # Search can outlast the short wait used for public database reads.
        # Charge queueing against the upstream timeout and never retry the request.
        started = time.monotonic()
        if not acquire(ASSISTANT_WORKERS, timeout=0.6 if post else 0.02):
            return 200, {"available": True, "busy": True}, None
        conn = None
        try:
            if post and time.monotonic() - started >= 0.02 and self.assistant_payload(data) != payload:
                raise ApiError(409, "stale")
            remaining = (2 if post else 1) - (time.monotonic() - started)
            if remaining <= 0:
                return 200, {"available": True, "busy": True}, None
            conn = HTTPConnection("127.0.0.1", 18087, timeout=remaining)
            endpoint = "/context" if context else "/ask" if post else "/health"
            conn.request(self.command, endpoint, body, {"Content-Type": "application/json"})
            response = conn.getresponse()
            if response.status == 200:
                result = json.loads(response.read(65536))
                # Reject a late result if the session, permission or reviewed revision changed.
                if post and self.assistant_payload(data) != payload:
                    raise ApiError(409, "stale")
                return 200, result, None
        except (HTTPException, OSError, ValueError):
            pass
        finally:
            try:
                if conn is not None:
                    conn.close()
            finally:
                ASSISTANT_WORKERS.release()
        return 200, {"available": False}, None

    def route(self):
        supplied = self.headers.get("X-Community-Key", "")
        if not hmac.compare_digest(supplied.encode(), self.server.proxy_key.encode()):
            raise ApiError(403, "forbidden")

        request = urlsplit(self.path)
        path = unquote(request.path)
        if path == "/health" and self.command == "GET":
            # Only the authenticated Worker may report provider availability, never secrets.
            flags = self.headers.get("X-Sakura-Bindings", "")
            if re.fullmatch(r"[01]{3,4}", flags) and flags != getattr(self.server, "last_bindings", None):
                self.server.last_bindings = flags
                status = "Sakura bindings cf=%s zai=%s zhipu=%s" % tuple(flags[:3])
                print(status + (" silicon=" + flags[3] if len(flags) == 4 else ""), file=sys.stderr, flush=True)
        if path == "/assistant":
            return self.assistant()

        if path == "/assistant/context":
            # Never forward this route through the public community proxy.
            return self.assistant(context=True)
        if self.command == "GET":
            if path == "/topics" or path.startswith("/posts/"):
                if not acquire(PUBLIC_READERS):
                    raise ApiError(503, "unavailable")
                try:
                    return self.read(path, request.query)
                finally:
                    PUBLIC_READERS.release()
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
            if path.startswith("/admin/"):
                db.execute("BEGIN")
                return 200, staff_read(db, self.current_user(db), path, params, before), None
            if path == "/moderation":
                db.execute("BEGIN")
                user = self.current_user(db)
                if not manager(user):
                    raise ApiError(403, "forbidden")
                # Apply the filter before the cursor limit. Aggregate only the selected
                # posts, across all revisions, in the same snapshot as the role check.
                reported = (" AND EXISTS (SELECT 1 FROM reports WHERE post=posts.id)"
                            if params.get("reports", [""])[0] == "1" else "")
                rows = db.execute(
                    "WITH selected AS (SELECT * FROM posts WHERE approved=1 AND id<?"
                    f"{reported} ORDER BY id DESC LIMIT ?) "
                    f"SELECT posts.id,posts.revision,posts.thread,posts.body,posts.created,{PUBLIC_AUTHOR},"
                    "flags.reasons,flags.through,flags.first_revision,"
                    "posts.edited,topics.title,topics.board,(topics.root=posts.id) AS is_topic,"
                    "(root.approved!=1) AS thread_closed FROM selected AS posts "
                    "JOIN users ON users.id=posts.author LEFT JOIN topics ON topics.key=posts.thread "
                    "LEFT JOIN posts root ON root.id=topics.root "
                    "LEFT JOIN (SELECT post,group_concat(DISTINCT reason) AS reasons,max(id) AS through,"
                    "min(revision) AS first_revision FROM reports WHERE post IN (SELECT id FROM selected) "
                    "GROUP BY post) flags ON flags.post=posts.id ORDER BY posts.id DESC", (before, LIMIT+1)
                ).fetchall()
                return 200, page(rows), None
            db.execute("BEGIN")
            if path == "/topics":
                if params.get("view") == ["mine"]:
                    return 200, replies_to_me(db, self.current_user(db)), None
                return 200, browse_topics(db, params, before), None
            return 200, read_thread(db, post_key(path), params, before, self.current_user(db)), None

    def write(self, path, data):
        if path == "/topics/search":
            # Keep typed terms out of access URLs. Use the public read budget and
            # exactly the same visibility rules as legacy GET searches.
            fields = {"threads", "board", "before", "q", "view", "scope"}
            if (data.keys() - fields or not all(isinstance(v, str) for v in data.values())
                    or not data.get("q", "").strip() or data.get("view") == "mine"):
                raise ApiError(400, "invalid")
            if not acquire(PUBLIC_READERS):
                raise ApiError(503, "unavailable")
            try:
                return self.read("/topics", urlencode(data, errors="strict"))
            except UnicodeError as error:
                raise ApiError(400, "invalid") from error
            finally:
                PUBLIC_READERS.release()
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
            if path == "/invite":
                require_moderator(user)
                limit(db, f"user:{user['id']}", "issue_invite", 12, 3600)
                code = issue_registration_invite(db, user["id"])
                staff_log(db, user, "invite")
                reference = db.execute("SELECT reference FROM registration_invites WHERE token=?",
                                       (digest(code),)).fetchone()[0]
                return 200, {"code": code, "reference": reference}, None
            if path.startswith("/admin/"):
                staff_write(db, user, path, data)
                return 200, {"ok": True}, None
            if user is None:
                raise ApiError(401, "login")
            if "member" in data and data["member"] != user["id"]:
                raise ApiError(401, "login")
            if path == "/entry/answer":
                mark_answer(db, user, data)
                return 200, {"ok": True}, None
            if path in ("/entry/report", "/entry/resolve"):
                handle_report(db, user, data, resolve=path == "/entry/resolve")
                return 200, {"ok": True}, None
            if path in ("/entry/edit", "/entry/delete"):
                edited = change_entry(db, user, path.rsplit("/", 1)[1], data)
                return 200, {"ok": True, "edited": edited}, None
            if path == "/moderation":
                raise ApiError(405, "method")
            if path.startswith("/reader/"):
                return 200, reader.update(db, user["id"], path.split("/")[-1], data, ApiError), None
            submission = clean(data, "submission", 36, 36)
            if not re.fullmatch(r"[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}", submission):
                raise ApiError(400, "invalid")
            now = int(time.time())
            db.execute("DELETE FROM submissions WHERE at<?", (now - 86400,))
            fresh = db.execute("INSERT OR IGNORE INTO submissions VALUES (?,?,?)", (user["id"], submission, now))
            if not fresh.rowcount or db.execute("SELECT 1 FROM forum_receipts WHERE author=? AND token=?",
                                                (user["id"], submission)).fetchone():
                return 200, previous_receipt(db, user["id"], submission, path, data), None
            limit(db, f"user:{user['id']}", "post", 8, 600)
            limit(db, "all", "post", 240, 86400)
            body = clean(data, "body", 1, 3000)
            check_content(body)
            if path == "/topics":
                title = clean(data, "title", 2, 100)
                check_content(title)
                board = data.get("board", "general")
                if board not in BOARDS:
                    raise ApiError(400, "invalid")
                key = "forum:" + secrets.token_hex(16)
                root = insert_post(db, key, user["id"], body)
                db.execute("INSERT INTO topics(key,title,root,board) VALUES (?,?,?,?)", (key, title, root, board))
            else:
                key = post_key(path)
                topic = find_topic(db, key)
                if topic and topic["deleted"]:
                    raise ApiError(409, "closed")
                board = topic["board"] if topic else None
                parent = data.get("parent")
                if parent is not None and (type(parent) is not int or not 0 < parent < 2**63):
                    raise ApiError(400, "invalid")
                root = insert_post(db, key, user["id"], body, parent, data.get("parent_revision", 0))
            db.execute("INSERT INTO forum_receipts(author,token,post) VALUES (?,?,?)", (user["id"], submission, root))
            return 201, {"published": True, "id": root, "key": key, "board": board}, None

    def auth_limit(self, action, count, username=None):
        actor = self.headers.get("X-Community-Visitor", "shared")
        if not re.fullmatch(r"[a-f0-9]{64}", actor):
            actor = "shared"
        with database(write=True) as db:
            limit(db, actor, action, count, 600)
            limit(db, "all", action, 120, 600)
            if username:
                limit(db, f"account:{username}", action, 15, 600)

    def code_digest(self, email, code, bind_to=None):
        # Keep existing registration codes valid across the rollout. Binding is account-specific.
        scope = "" if bind_to is None else f"bind:{bind_to}:"
        return hmac.new(
            self.server.proxy_key.encode(),
            f"{scope}{email}:{code}".encode(),
            hashlib.sha256,
        ).hexdigest()

    def check_email_code(self, db, email, code, bind_to=None):
        row = db.execute(
            "SELECT code,expires,attempts FROM email_codes WHERE email=?", (email,)
        ).fetchone()
        if row is None:
            return False
        if row["expires"] <= int(time.time()):
            db.execute("DELETE FROM email_codes WHERE email=?", (email,))
            return False
        if row["attempts"] >= EMAIL_CODE_ATTEMPTS:
            return False
        if not hmac.compare_digest(row["code"], self.code_digest(email, code, bind_to)):
            db.execute("UPDATE email_codes SET attempts=attempts+1 WHERE email=?", (email,))
            return False
        db.execute("DELETE FROM email_codes WHERE email=?", (email,))
        return True

    def email_code(self, data):
        email = normalize_email(data.get("email"))
        purpose, lang = data.get("purpose", "register"), data.get("lang", "en")
        if purpose not in ("register", "bind") or lang not in ("zh", "en"):
            raise ApiError(400, "invalid")
        bind_to = None
        if purpose == "bind":
            with database() as db:
                user = self.current_user(db)
            if user is None:
                raise ApiError(401, "login")
            bind_to = user["id"]
            self.auth_limit("email_bind_code", 6)
        else:
            self.auth_limit("email_code", 6)
        code = f"{secrets.randbelow(1000000):06d}"
        fingerprint = self.code_digest(email, code, bind_to)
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
                (email, fingerprint, now + EMAIL_CODE_AGE, now),
            )
        try:
            send_email_code(email, code, purpose, lang)
        except ApiError:
            with database(write=True) as db:
                db.execute("DELETE FROM email_codes WHERE email=? AND code=?", (email, fingerprint))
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
            if self.check_email_code(db, email, code, bind_to=user["id"]):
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
        if db.execute("SELECT suspended FROM users WHERE id=?", (user_id,)).fetchone()[0]:
            raise ApiError(403, "suspended")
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

    @measured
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


def public_entry(row):
    entry = dict(row)
    if entry.get("deleted"):
        for field in ("author_id", "name", "invited", "moderator", "delegated", "contributions"):
            entry.pop(field, None)
    return entry


def page(rows):
    visible = rows[:LIMIT]
    return {"items": [public_entry(row) for row in visible], "before": visible[-1]["id"] if len(rows) > LIMIT else None}


def post_key(path):
    match = re.fullmatch(rf"/posts/({KEY})", path)
    if match is None:
        raise ApiError(404, "missing")
    return match[1]


def find_topic(db, key):
    if not key.startswith("forum:"):
        return None
    topic = db.execute(
        f"SELECT topics.title,topics.root,topics.board,1 AS is_topic,posts.approved=-2 AS deleted,posts.id,posts.revision,posts.edited,posts.body,posts.created,{PUBLIC_AUTHOR} "
        "FROM topics JOIN posts ON posts.id=topics.root JOIN users ON users.id=posts.author "
        f"WHERE topics.key=? AND {VISIBLE_TOPIC}",
        (key,),
    ).fetchone()
    if topic is None:
        raise ApiError(404, "missing")
    return topic


def session_cookie(value, age):
    return f"{SESSION}={value}; Max-Age={age}; Path=/; Secure; HttpOnly; SameSite=Strict"


def admin(action, value):
    with database(write=True) as db:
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
        elif action == "grant-admin":
            db.execute("INSERT OR IGNORE INTO users(name,invited) VALUES (?,1)", (value,))
            db.execute("UPDATE users SET moderator=max(moderator,1) WHERE name=?", (value,))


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
    parser.add_argument("action", choices=["serve", "invite", "grant-admin", "bootstrap-admin"])
    parser.add_argument("value", nargs="?")
    args = parser.parse_args()
    initialize()
    if args.action == "bootstrap-admin":
        bootstrap_super_admin()
        return
    if args.action != "serve":
        if args.action != "invite" and args.value is None:
            parser.error("This command requires a value.")
        admin(args.action, args.value)
        return
    key = os.environ.get("COMMUNITY_PROXY_KEY", "")
    if len(key) < 32:
        raise SystemExit("Set COMMUNITY_PROXY_KEY to a random secret of at least 32 characters.")
    with Server(("127.0.0.1", int(os.environ.get("COMMUNITY_PORT", "8791"))), Service) as server:
        server.proxy_key = key
        server.serve_forever()


if __name__ == "__main__":
    main()
