"""Private reader preferences and active reading totals."""
import json
import re
import time
from pathlib import Path

TOPICS = json.loads(Path(__file__).with_name("reader_topics.json").read_text(encoding="utf-8"))
ARTICLE = re.compile(r"(?:blog|reading):[a-z0-9-]{1,160}")
SCHEMA = """
CREATE TABLE IF NOT EXISTS reader_settings (
  member INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  tracking INTEGER NOT NULL DEFAULT 0, epoch INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS reader_topics (
  member INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic TEXT NOT NULL, PRIMARY KEY(member,topic)
);
CREATE TABLE IF NOT EXISTS reader_items (
  member INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, article TEXT NOT NULL,
  saved INTEGER NOT NULL DEFAULT 0, seconds INTEGER NOT NULL DEFAULT 0, last_read INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(member,article)
);
CREATE TABLE IF NOT EXISTS reader_visits (
  member INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, visit TEXT NOT NULL,
  article TEXT NOT NULL, started INTEGER NOT NULL, seconds INTEGER NOT NULL,
  PRIMARY KEY(member,visit)
);
CREATE INDEX IF NOT EXISTS reader_visit_expiry ON reader_visits(started);
"""

def settings(db, member):
    row = db.execute("SELECT tracking,epoch FROM reader_settings WHERE member=?", (member,)).fetchone()
    return (bool(row[0]), row[1]) if row else (False, 0)


def profile(db, member, article=None):
    tracking, epoch = settings(db, member)
    topics = [r[0] for r in db.execute("SELECT topic FROM reader_topics WHERE member=? ORDER BY topic", (member,))]
    sql = "SELECT article,saved,seconds,last_read FROM reader_items WHERE member=?"
    rows = db.execute(sql, (member,)) if article is None else db.execute(sql + " AND article=?", (member, article))
    return {"member": member, "topics": topics, "tracking": tracking, "epoch": epoch,
            "now": int(time.time()), "items": [dict(r) for r in rows]}


def update(db, member, action, data, reject):
    if type(data.get("member")) is not int or data["member"] != member:
        raise reject(409, "account_changed")
    article = data.get("article", "")
    if action in ("bookmark", "time") and not (isinstance(article, str) and ARTICLE.fullmatch(article)):
        raise reject(400, "invalid")
    value = data.get("enabled")
    if action in ("bookmark", "topic", "tracking") and type(value) is not bool:
        raise reject(400, "invalid")
    now = int(time.time())
    if action in ("time", "bookmark") and (action == "time" or value):
        existing = db.execute("SELECT 1 FROM reader_items WHERE member=? AND article=?", (member, article)).fetchone()
        if not existing and db.execute("SELECT count(*) FROM reader_items WHERE member=?", (member,)).fetchone()[0] >= 10000:
            raise reject(429, "rate_limit")
    if action == "bookmark":
        if value:
            db.execute("INSERT INTO reader_items(member,article,saved) VALUES(?,?,?) "
                       "ON CONFLICT(member,article) DO UPDATE SET saved=excluded.saved WHERE saved=0",
                       (member, article, now))
        else:
            db.execute("UPDATE reader_items SET saved=0 WHERE member=? AND article=?", (member, article))
            db.execute("DELETE FROM reader_items WHERE member=? AND article=? AND seconds=0", (member, article))
    elif action == "topic":
        topic = data.get("topic")
        if not isinstance(topic, str) or topic not in TOPICS:
            raise reject(400, "invalid")
        if value:
            db.execute("INSERT OR IGNORE INTO reader_topics VALUES(?,?)", (member, topic))
        else:
            db.execute("DELETE FROM reader_topics WHERE member=? AND topic=?", (member, topic))
    elif action in ("tracking", "clear"):
        tracking, epoch = settings(db, member)
        if action == "clear":
            db.execute("DELETE FROM reader_items WHERE member=? AND saved=0", (member,))
            db.execute("UPDATE reader_items SET seconds=0,last_read=0 WHERE member=?", (member,))
        if action == "clear" or value != tracking:
            db.execute("INSERT OR REPLACE INTO reader_settings VALUES(?,?,?)",
                       (member, int(value if action == "tracking" else tracking), epoch + 1))
            db.execute("DELETE FROM reader_visits WHERE member=?", (member,))
    elif action == "time":
        tracking, epoch = settings(db, member)
        if not tracking or data.get("epoch") != epoch:
            raise reject(409, "tracking_changed")
        visit, seconds, start = data.get("visit"), data.get("seconds"), data.get("started")
        if (not isinstance(visit, str) or not re.fullmatch(r"[a-f0-9]{32}", visit)
                or type(start) is not int or not now-172800 < start <= now+30
                or type(seconds) is not int or not 1 <= seconds <= min(172800, now-start+30)):
            raise reject(400, "invalid")
        db.execute("DELETE FROM reader_visits WHERE started<=?", (now-172800,))
        previous = db.execute("SELECT article,started,seconds FROM reader_visits WHERE member=? AND visit=?",
                              (member, visit)).fetchone()
        if not previous and db.execute("SELECT count(*) FROM reader_visits WHERE member=?", (member,)).fetchone()[0] >= 2048:
            raise reject(429, "rate_limit")
        if previous and (previous[0] != article or previous[1] != start):
            raise reject(400, "invalid")
        delta = max(0, seconds - (previous[2] if previous else 0))
        if delta:
            db.execute("INSERT OR REPLACE INTO reader_visits VALUES(?,?,?,?,?)", (member, visit, article, start, seconds))
            db.execute("INSERT INTO reader_items(member,article,seconds,last_read) VALUES(?,?,?,?) "
                       "ON CONFLICT(member,article) DO UPDATE SET seconds=seconds+excluded.seconds,last_read=excluded.last_read",
                       (member, article, delta, now))
    else:
        raise reject(404, "missing")
    return {"ok": True}
