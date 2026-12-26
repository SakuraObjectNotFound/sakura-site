"""Build the local index from fixed, public HTTPS sources. No user-supplied URLs."""
import hashlib
import html
import json
import os
import re
import sqlite3
import time
import unicodedata
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request

DB = Path(os.getenv("SAKURA_DB", "/var/lib/sakura-search/index.sqlite3"))
SITE = "https://objectnotfound.top"
FEEDS = {
    "OpenAI": "https://openai.com/news/rss.xml",
    "Hugging Face": "https://huggingface.co/blog/feed.xml",
    "Spring": "https://spring.io/blog.atom",
    "Spring AI": "https://github.com/spring-projects/spring-ai/releases.atom",
    "Spring Boot": "https://github.com/spring-projects/spring-boot/releases.atom",
}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def download(url, limit):
    request = Request(url, headers={"User-Agent": "SakuraSiteReader/1.0 (+https://objectnotfound.top/)"})
    with build_opener(NoRedirect).open(request, timeout=10) as response:
        data = response.read(limit + 1)
    if not data or len(data) > limit:
        raise ValueError("unexpected size")
    return data


def normalize(text):
    return unicodedata.normalize("NFKC", text).lower()


def tokens(text):
    for word in re.findall(r"[a-z0-9]+|[\u3400-\u9fff]+", normalize(text)):
        if word.isascii():
            yield word
        elif len(word) > 1:
            for i in range(len(word) - 1):
                yield word[i:i+2]


def site_rows(data, lang):
    rows = json.loads(data)
    for row in rows:
        prefix = "/zh/" if lang == "zh" else "/"
        if not re.fullmatch(prefix + r"(blog|reading)/[a-zA-Z0-9_-]+/", row["href"]):
            raise ValueError("unexpected article path")
        yield row["title"][:180], row["text"][:2600], SITE + row["href"], row["date"][:10]


def plain(text):
    return " ".join(html.unescape(re.sub(r"<[^>]*>", " ", text)).split())


def feed_rows(data, source):
    if re.search(br"<!DOCTYPE|<!ENTITY", data, re.I):
        raise ValueError("unsupported feed")
    root = ET.fromstring(data)
    url = urlsplit(FEEDS[source])
    for item in (root.findall("./channel/item") or root.findall("{*}entry"))[:80]:
        title = plain(item.findtext("{*}title", ""))[:180]
        link = next(((node.get("href") or node.text or "").strip()
                     for node in item.findall("{*}link") if node.get("rel", "alternate") == "alternate"), "")
        dest = urlsplit(link)
        if not title or dest.scheme != "https" or dest.netloc != url.netloc:
            continue
        date = item.findtext("{*}pubDate")
        try:
            if date:
                dt = parsedate_to_datetime(date)
            else:
                dt = datetime.fromisoformat((item.findtext("{*}published") or item.findtext("{*}updated") or "")
                                            .replace("Z", "+00:00"))
            if dt.timestamp() > time.time() + 3600:
                continue
        except (ValueError, TypeError, OverflowError):
            continue
        body = item.findtext("{*}description") or item.findtext("{*}summary") or item.findtext("{*}content") or ""
        yield title, plain(body)[:900], link, dt.astimezone(timezone.utc).date().isoformat()


def prepare(db):
    db.executescript("""
        PRAGMA journal_mode=WAL;
        CREATE TABLE IF NOT EXISTS refresh(source TEXT PRIMARY KEY, digest TEXT, checked INTEGER);
        CREATE TABLE IF NOT EXISTS catalog(lang TEXT PRIMARY KEY, digest TEXT);
        CREATE TABLE IF NOT EXISTS site_cache(
            lang TEXT, url TEXT, revision TEXT NOT NULL, body TEXT NOT NULL,
            PRIMARY KEY(lang, url)
        );
        CREATE VIRTUAL TABLE IF NOT EXISTS docs USING fts5(
            headline, body, source UNINDEXED, lang UNINDEXED, title UNINDEXED,
            snippet UNINDEXED, url UNINDEXED, published UNINDEXED
        );
    """)


def ingest(db, source, data):
    digest = hashlib.sha256(data).hexdigest()
    current = db.execute("SELECT digest FROM refresh WHERE source=?", (source,)).fetchone()
    with db:
        if not current or current[0] != digest:
            site = source in ("zh", "en")
            rows = list(site_rows(data, source) if site else feed_rows(data, source))
            if not rows:
                raise ValueError("empty source")
            db.execute("DELETE FROM docs WHERE source=?", (source,))
            db.executemany("INSERT INTO docs VALUES (?,?,?,?,?,?,?,?)", (
                (" ".join(tokens((title if site else source + " " + title))), " ".join(tokens(body)),
                 source, source if site else "", title, body, url, date)
                for title, body, url, date in rows))
        db.execute("INSERT OR REPLACE INTO refresh VALUES (?,?,?)", (source, digest, int(time.time())))


class Article(HTMLParser):
    """Extract the published description and the prose block, skipping site controls."""
    def __init__(self):
        super().__init__()
        self.depth = 0
        self.skip = 0
        self.parts = []
        self.description = ""

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("name") == "description":
            self.description = attrs.get("content", "")
        if tag == "div" and (self.depth or "prose" in (attrs.get("class") or "").split()):
            self.depth += 1
        if tag in ("script", "style", "pre", "button"):
            self.skip += 1

    def handle_endtag(self, tag):
        if tag == "div" and self.depth:
            self.depth -= 1
        if tag in ("script", "style", "pre", "button") and self.skip:
            self.skip -= 1

    def handle_data(self, text):
        if self.depth and not self.skip:
            self.parts.append(text)

    def excerpt(self):
        return " ".join((self.description + " " + " ".join(self.parts)).split())[:2400]


def sync_site(db, lang):
    raw = download(SITE + "/reader-index/" + lang + ".json", 3_000_000)
    digest = hashlib.sha256(b"pages-v2:" + raw).hexdigest()
    previous = db.execute("SELECT digest FROM catalog WHERE lang=?", (lang,)).fetchone()
    if previous and previous[0] == digest:
        with db:
            db.execute("UPDATE refresh SET checked=? WHERE source=?", (int(time.time()), lang))
        return

    # Account for pages retired by a guide and sample URLs retired by the labs.
    pages, retired = {}, set()
    base = "/zh/" if lang == "zh" else "/"
    for item in json.loads(raw):
        if not re.fullmatch(r"(blog|reading):[a-zA-Z0-9_-]+", item["id"]):
            raise ValueError("unexpected article id")
        kind, slug = item["id"].split(":")
        section = SITE + base + kind + "/"
        url = section + slug + "/"
        if item.get("record") is True:
            retired.add(url)
            continue
        if url in pages:
            raise ValueError("repeated page")
        pages[url] = item
        for chapter in item.get("chapters", []):
            if chapter and re.fullmatch(r"[a-z0-9-]+", chapter[0]):
                retired.add(section + chapter[0] + "/")

    current = {url: (title, body, date) for url, title, body, date in db.execute(
        "SELECT url,title,snippet,published FROM docs WHERE source=?", (lang,))}
    if not pages or len(pages) < len(current.keys() - retired) * 0.8:
        raise ValueError("incomplete catalog")

    cache = {url: (revision, body) for url, revision, body in db.execute(
        "SELECT url,revision,body FROM site_cache WHERE lang=?", (lang,))}
    rows, missing = [], []
    for url, item in pages.items():
        author = item.get("byline")
        prefix = author + " · " if author else ""
        title, date = item["title"], item["date"]
        revision = json.dumps([title, date, prefix, item.get("revision")], ensure_ascii=False)
        old_revision, body = cache.get(url, (None, ""))
        if old_revision != revision:
            old_title, body, old_date = current.get(url, ("", "", ""))
            if (item.get("revision") or not body or title != old_title or
                    not body.startswith(prefix) or (previous and date != old_date)):
                missing.append((url, revision, prefix))
                continue
        rows.append(dict(title=title, text=body, href=url[len(SITE):], date=date))

    # Persist successful downloads across rounds. Readers keep the last complete index.
    if missing:
        for url, revision, prefix in missing[:5]:
            page = Article()
            page.feed(download(url, 2_000_000).decode("utf-8"))
            if not page.excerpt():
                raise ValueError("empty article")
            body = prefix + page.excerpt()
            with db:
                db.execute("INSERT OR REPLACE INTO site_cache VALUES (?,?,?,?)",
                           (lang, url, revision, body))
            item = pages[url]
            rows.append(dict(title=item["title"], text=body, href=url[len(SITE):], date=item["date"]))
        if len(missing) > 5:
            return

    rows.sort(key=lambda row: row["href"])
    ingest(db, lang, json.dumps(rows, ensure_ascii=False).encode())
    with db:
        db.executemany("DELETE FROM site_cache WHERE lang=? AND url=?",
                       ((lang, url) for url in cache.keys() - pages.keys()))
        db.execute("INSERT OR REPLACE INTO catalog VALUES (?,?)", (lang, digest))


def refresh():
    db = sqlite3.connect(DB)
    prepare(db)
    for source, url in FEEDS.items():
        try:
            ingest(db, source, download(url, 4_000_000))
        except Exception as error:
            print(source, "retaining previous feed", type(error).__name__, flush=True)
    for lang in ("zh", "en"):
        try:
            seed = Path("seed") / (lang + ".json")
            if not db.execute("SELECT 1 FROM refresh WHERE source=?", (lang,)).fetchone() and seed.is_file():
                ingest(db, lang, seed.read_bytes())
            sync_site(db, lang)
        except Exception as error:
            print(lang, "retaining previous catalog", type(error).__name__, flush=True)
    print(db.execute("SELECT source, count(*) FROM docs GROUP BY source").fetchall(), flush=True)
    db.close()


if __name__ == "__main__":
    refresh()
