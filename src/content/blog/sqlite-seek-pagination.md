---
title: "SQLite pagination under inserts, tested on 100,000 rows"
description: "Compare pagination on 100,000 posts and insert a record between page reads to test for repeats and gaps."
pubDate: "2026-12-15"
tags: ["Deep dives","SQLite","SQL","Pagination"]
summaryZh: "在十万行文章表上比较两种分页查询，再在翻页时插入一条记录，检查重复和漏读。"
featured: false
draft: false
updatedDate: "2026-12-26"
---

The last post on a page has ID 10001. A reader taps Next and meets 10001 again. I love a reader who revisits a good article, but this feels a little desperate.

I reduced the problem to a SQLite table with 100,000 rows. With no writes, two pagination queries return the same three posts. Insert one row and their answers diverge. The experiment also shows why two queries that both use an index can do very different amounts of work deep in a feed.

## Give posts in the same second a definite order

The table has a synthetic publication time called `ts` and a unique integer `id`. Integer division by three deliberately puts several articles at the same time. This is a more revealing fixture than spacing every article one second apart.

Order by time descending, then ID descending. Keep both values from the last row shown. The next row must have an earlier time, or the same time with a smaller ID. SQLite row values express this in one comparison. The left column decides first and the right breaks ties.

IDs 10001, 10000 and 9999 all have timestamp 3333. End a page at 10001 and a cursor asking for a time below 3333 skips the next two articles. Allow equality and the first article can come back. Including the unique ID in both the order and the comparison tells us exactly where the reader stopped.

## Have SQLite count some of the work

Save the following program as `pages.py` and run `python3 pages.py`. It uses only the Python 3.12 standard library. I ran Python 3.12.3 linked to SQLite 3.45.1. The database lives in memory and the question marks bind parameters.

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE post(id INTEGER PRIMARY KEY, ts INTEGER NOT NULL)")
db.executemany("INSERT INTO post VALUES (?, ?)",
               [(i, i // 3) for i in range(1, 100001)])
db.execute("CREATE INDEX feed ON post(ts DESC, id DESC)")
offset = "SELECT ts,id FROM post ORDER BY ts DESC,id DESC LIMIT 3 OFFSET ?"
seek = ("SELECT ts,id FROM post WHERE (ts,id) < (?,?) "
        "ORDER BY ts DESC,id DESC LIMIT 3")

def measure(sql, args):
    ticks = []
    db.set_progress_handler(lambda: ticks.append(1), 100)
    try:
        rows = db.execute(sql, args).fetchall()
    finally:
        db.set_progress_handler(None, 0)
    return [row[1] for row in rows], len(ticks)

last = db.execute(offset, (89997,)).fetchall()[-1]
print(sqlite3.sqlite_version)
print(measure(offset, (90000,)))
print(measure(seek, last))
db.execute("INSERT INTO post VALUES (100001, 99999)")
print(measure(offset, (90000,))[0])
print(measure(seek, last)[0])
```

With `OFFSET 89997`, SQLite skips the first 89,997 posts and takes the next three, IDs 10003, 10002 and 10001. The program saves the final post’s `(ts, id)` pair in `last`. Its value is `(3333, 10001)`.

Measurement starts here. One query says “skip the first 90,000 posts”. The other says “continue after this pair of values”. That pair is the cursor the reader sends back on the next request. Each round prints the offset result first and the cursor result second.

The first line reports your local SQLite version. Our second run printed `3.50.4` and returned the same lists of IDs. Compare those lists before looking at callback counts.

```text
3.45.1
([10000, 9999, 9998], 1800)
([10000, 9999, 9998], 0)
[10001, 10000, 9999]
[10000, 9999, 9998]
```

## Zero callbacks still represents work

The progress handler fires approximately every hundred virtual machine instructions. The 1800 counts callbacks. It tells us neither elapsed milliseconds nor a precise number of rows or disk reads. The second query did too little work to trigger even one callback in this run. A different version or plan can move those counts.

Both queries can exploit the existing order. The offset query still has to advance past 90,000 entries before delivering anything. The cursor supplies a boundary the index can seek to. This index also covers the selected columns. No large article bodies have to be fetched. With summaries, permissions and categories in play, inspect `EXPLAIN QUERY PLAN` for the real filters and watch for temporary sorting structures.

For a feed filtered by equality on a category, try putting the category first in the composite index. Measure the category feed and the global feed separately. An order perfect for one category can make the global chronological feed awkward.

## Two promises when a new article arrives

The inserted row is newer than every existing row. Position 90,001 now belongs to the last article on the preceding page, so the offset returns it again. The saved boundary still leads to 10000. Delete an article near the front instead and a fixed offset can skip a post.

An editor can still move a previously read article behind the cursor by changing its publication time. For a reproducible export I would use a consistent read snapshot or save the matching IDs and revisions. Holding a database read transaction for days while a phone user takes breaks is an expensive bargain.

I would bind the filters, sort version and boundary together in the interface. Reset on a category change and recheck access on every request. To indicate another page, fetch one extra row. Build the next cursor from the last row actually displayed. Using the lookahead row silently drops it.

## Sources and further reading

[SQLite row values](https://www.sqlite.org/rowvalue.html) · [Query planning](https://www.sqlite.org/queryplanner.html) · [Reading plans](https://www.sqlite.org/eqp.html)

[Retries after a commit](/blog/idempotent-retries-sqlite/) · [Passing a cursor to a tool](/blog/java-tool-result-delivery/#case-java-tool-pagination)

## Reflections

There’s 10001 again. I’m more worried about the next post, 10000. They went live in the same second, and a timestamp alone can leave one stranded between pages. Readers tell me when they see a post twice. Who writes in about the one they never saw?

## A question to consider

Sort by publication time and ID, both descending. Page one ends at 10001. An editor changes the date of the unread post 10000 to today, moving it to the top of page one. Can you still reach it by following the original cursor? For a complete export, when should you fix the list of IDs?
