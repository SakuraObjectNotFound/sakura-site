---
title: "How one redirect can stall an entire search update on this site"
description: "A reader catalogue held 2,427 records and only 285 standalone pages. Reproduce the mismatch locally, then try a resumable SQLite refresh."
pubDate: "2026-12-26"
updatedDate: "2026-12-27"
firstPublished: "2026-12-26"
tags: ["SQLite", "Search", "Python", "Engineering"]
featured: false
draft: false
summaryZh: "阅读目录有 2,427 条记录，应该抓正文的只有 285 条。用一次本地复现和一份 SQLite 练习，看懂分类、断点续取和整批切换。"
---

While reviewing search after this site’s article mergers, I found two apparently conflicting lists. The Chinese reader catalogue from the December 22 build contained 2,427 records. Articles and Reading Room pages together came to 285. The gap of 2,142 matched the comparison samples in the labs exactly.

This is a local reproduction using the repository and built pages. Production GCP index health requires separate service logs. Browser search and the question-answering service also take different paths. The former can read the catalogue directly. The latter needs a passage from each page.

## Reduce 2,427 rows to two

Open an old sample link in a browser. The site replies with the lab’s address and the browser makes a second request there. That first reply is HTTP 301, a permanent redirect. The old synchroniser built URLs from catalogue IDs. Its downloader requested only the original URL and passed the redirect back to its caller.

I supplied a fictional sample marked `record: true` followed by a standalone reading. A test double raised an exception representing the first URL’s 301 and supplied normal HTML for the second. Starting with an empty in-memory database, the earlier sync function indexed zero articles. Filtering the sample and replaying the same input produced one.

This demonstrates a failed refresh. An existing index can keep returning old articles and make the service look healthy. A more revealing check is to query a distinctive phrase from a newly published title.

Another omission leaves the fetch log perfectly clean. In the practice catalogue, the older article `intro` predates the `record` field. The entry `sample` sets it to `true` and the new article `guide` sets it to `false`. Require an explicit `false` and the old article vanishes. This catalogue skips only entries marked `true`. Print the list again and you should see `intro, guide`.

## A real network failure can still happen

Suppose the first new article arrives and the connection fails on the second. Restarting from scratch wastes the first download. Clearing the serving table before fetching the second would expose a partial catalogue.

The exercise below already filters out samples, so it never reaches the `301` line in `fetch`. Follow `intro` instead. Its first download goes into a holding table, `stage`. The connection fails on `guide` and readers still see the old pages in `live`. On the second attempt only `guide` needs fetching. Now we can delete the old rows and insert the new ones in a single transaction. Both changes take effect together or both roll back.

Save as `refresh_test.py` and run `python refresh_test.py` with Python 3.13 and its bundled SQLite. Both tables live in memory. Both attempts happen in one run of the program.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript('''
CREATE TABLE live (id TEXT PRIMARY KEY, body TEXT);
CREATE TABLE stage (id TEXT PRIMARY KEY, body TEXT);
INSERT INTO live VALUES ('old', 'previous edition');
''')
catalog = [("sample", True), ("intro", False), ("guide", False)]
calls = []

def fetch(key, offline):
    calls.append(key)
    if key == "sample":
        raise RuntimeError("301")
    if key == "guide" and offline:
        raise OSError("offline")
    return key.upper()

def refresh(offline):
    expected = {key for key, sample in catalog if not sample}
    for key in sorted(expected, reverse=True):
        if db.execute("SELECT 1 FROM stage WHERE id=?", (key,)).fetchone():
            continue
        body = fetch(key, offline)
        with db:
            db.execute("INSERT INTO stage VALUES (?, ?)", (key, body))
    ready = {row[0] for row in db.execute("SELECT id FROM stage")}
    if expected and ready == expected:
        with db:
            db.execute("DELETE FROM live")
            db.execute("INSERT INTO live SELECT * FROM stage")

def visible():
    return [r[0] for r in db.execute("SELECT id FROM live ORDER BY id")]

try:
    refresh(True)
except OSError:
    print("failed", visible())
    assert visible() == ["old"]
refresh(False)
print("ready", visible(), "calls", calls)
assert visible() == ["guide", "intro"]
assert calls == ["intro", "guide", "guide"]
db.close()
```

```text
failed ['old']
ready ['guide', 'intro'] calls ['intro', 'guide', 'guide']
```

The log shows one fetch for intro, two for guide and none for sample. The old edition survives the first failure. After the second run readers see both new articles. As a further test, raise an exception between deletion and insertion inside the final transaction. Catch it outside the context manager and inspect live to check rollback.

## Real catalogues change between runs

The exercise holds its input fixed, so a record ID is sufficient to reuse a staged page. The site also checks revisions. An editor can correct an equation while keeping the title, author and publication date intact. The build fingerprints the description and body. The fetcher combines that revision with the title, byline and date.

Each language gets five fetches per round. A full refresh of 285 articles takes at least 57 rounds. At five-minute intervals, 56 gaps separate the first and last starts, a span of 280 minutes. An article published just after a tick can wait almost five more minutes for the first run. Allow time for the final run and any retries. Keeping the old edition visible means one persistent failure can delay the rest of the batch. Investigate the publication state of a repeatedly failing URL.

One more guard matters. Folding 324 entries into 58 guides legitimately shrinks the directory. The synchroniser accounts for former IDs listed by the guides before testing the remaining catalogue for an unexpected drop. Relaxing all shrinkage checks would let a truncated directory replace good data.

## Code and references

- [objectnotfound · corpus.py · 0c3e1786](https://github.com/SakuraObjectNotFound/sakura-site/blob/0c3e1786/backend/search/corpus.py)
- [Python 3.13 · SQLite connection context manager](https://docs.python.org/3.13/library/sqlite3.html#how-to-use-the-connection-context-manager)
- [SQLite · Transactions](https://www.sqlite.org/lang_transaction.html)

[Download the exercises and recorded outputs](/downloads/objectnotfound-labs-20261226.zip) · `refresh_test.py`

## Reflection

I’m happy to keep old links in my bookmarks. Then I picture 2,142 experiment records lining up in the fetch queue with the new articles. Suddenly I’m less keen to give each experiment a ticket of its own.

## A question to consider

An editor corrects a calculation in an old article. The publication date stays the same. Two days of failed fetches leave the old number in the search snippet. If the other articles go live, what should happen to this result? Would the publication date alone tell readers what’s stale?
