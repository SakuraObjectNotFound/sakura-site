---
title: "When a retry posts the same reply twice, keep a receipt"
description: "Replay a forum submission in SQLite and check how to prevent duplicate comments after a connection drops."
pubDate: "2026-12-15"
tags: ["Deep dives","SQLite","API","Transactions"]
summaryZh: "在 SQLite 里重放一次论坛发帖请求，检查连接中断之后怎样避免同一条留言被保存两次。"
featured: false
draft: false
updatedDate: "2026-12-18"
---

You spend ten minutes writing a forum reply. Send spins, the request times out and you try again. Two identical replies appear. Someone helpfully asks whether the forum has acquired an echo.

Disabling the button filters out some double clicks. The more interesting failure comes after the button lights up again. The database may have committed the first reply while the response never reached the browser. Both the reader and the client lack one fact. Did the operation succeed?

## Give one intention an identity

Suppose the endpoint publishes plain text in a single fixed thread. Before sending, the client generates a sufficiently random request key and keeps it with the pending draft. As long as the client is trying to confirm that same submission, reuse the key. A deliberate second post gets a fresh key, even if the text is identical.

A body hash makes a poor substitute. Two people can say “thanks”. One person can say it again tomorrow. Comparing bodies is useful for detecting a change to an existing request. Inferring intent from them is a much harder job.

A receipt also needs an owner. This example keys it by the authenticated actor and request key. In a service the actor comes from the session. If an endpoint addresses multiple threads, compare the destination, operation and every field that affects the result. Recheck permissions even when a receipt exists.

## Commit the reply and receipt together

Save this as `reply.py` and run `python3 reply.py` with Python 3.12. An in-memory SQLite database keeps the demonstration repeatable. Transactions are explicit. Our successful response contains just a reply ID, so a receipt can reproduce the entire promised result.

```python
import sqlite3

db = sqlite3.connect(":memory:", isolation_level=None)
db.executescript("""
CREATE TABLE reply(id INTEGER PRIMARY KEY, body TEXT NOT NULL);
CREATE TABLE receipt(
  actor INTEGER, request_key TEXT, body TEXT NOT NULL, reply_id INTEGER,
  PRIMARY KEY(actor, request_key)
) WITHOUT ROWID;
""")

def publish(actor, key, body, crash=False):
    db.execute("BEGIN IMMEDIATE")
    try:
        old = db.execute(
            "SELECT body, reply_id FROM receipt WHERE actor=? AND request_key=?",
            (actor, key)).fetchone()
        if old:
            if old[0] != body:
                raise ValueError("key reused with different content")
            result = old[1]
        else:
            result = db.execute(
                "INSERT INTO reply(body) VALUES (?)", (body,)).lastrowid
            if crash:
                raise RuntimeError("before receipt")
            db.execute("INSERT INTO receipt VALUES (?,?,?,?)",
                       (actor, key, body, result))
        db.execute("COMMIT")
        return result
    except BaseException:
        if db.in_transaction:
            db.execute("ROLLBACK")
        raise

publish(7, "k1", "hello")
print(publish(7, "k1", "hello"))
try:
    publish(7, "k1", "edited")
except ValueError as e:
    print(e)
try:
    publish(7, "k2", "next", crash=True)
except RuntimeError:
    print(db.execute("SELECT count(*) FROM reply").fetchone()[0])
print(publish(7, "k2", "next"))
print(publish(8, "k1", "hello"))
```

On Python 3.12.3 with SQLite 3.45.1 I got the following output.

```text
1
key reused with different content
1
2
3
```

A successful call hides before the first line. The program deliberately discards its result to simulate a lost response. The next attempt finds the receipt and returns ID 1. Changing the text while keeping the key produces a conflict. An HTTP interface could map that to 409 and invite the reader to confirm a fresh submission.

The third line also says 1. This time it comes from `SELECT count(*) FROM reply`, the total number of replies. The program had inserted `next` and deliberately failed before storing its receipt. If the transaction had left that partial write behind, the count would be two.

Retrying with `k2` succeeds and returns reply ID 2. Another account using `k1` gets ID 3. The consecutive IDs are incidental. Check that retrying the same submission returns its original ID.

## What if two requests arrive together?

A read followed by a write can leave a gap. Two connections could both see no receipt before trying to insert. Here `BEGIN IMMEDIATE` attempts to start a write transaction before the read. SQLite allows one write transaction at a time. The other connection may wait or receive a busy error. The composite primary key also states the uniqueness requirement in the database.

The program runs sequentially on one connection. It exercises replay, conflict and rollback. To test contention, open two connections to the same temporary database file. Two independently opened `:memory:` databases have never met. Pause connection A before commit, ask B to start a write transaction, and record waiting and failure separately. If B retries the whole transaction later, it should keep its key.

Keep uploads, model calls and email delivery out of the locked section. A slow external call can queue unrelated writes. For notifications, store a pending event alongside the reply and deliver it in a separate job. That job can also stop between delivery and acknowledgement. A stable event ID lets a cooperating recipient deduplicate.

## When can a receipt expire?

Ask how late a client may retry. Ten minutes in a tunnel and an offline draft replayed tomorrow call for different retention. Once this design drops the receipt, an old attempt looks new. Define a retry window and let people check their posting history after it closes.

I stored the body twice to make conflicts obvious. A production design has to address storage cost, deletion and retention. A digest of a well-defined request and a minimal result may suffice. Rules for field order, missing values and line endings must remain consistent across attempts.

## Sources and further reading

[SQLite transactions](https://www.sqlite.org/lang_transaction.html) · [Python 3.12 sqlite3](https://docs.python.org/3.12/library/sqlite3.html)

[New posts and pagination](/blog/sqlite-seek-pagination/) · [Classifying retries by side effects](/blog/java-retry-capacity/#case-java-workflow-retry-class)

## Reflections

“That didn’t go through. Let me post it again.” Twice in a row, it’s almost self-explanatory. I’d test the retry button by cutting the connection just after the transaction commits both the reply and its receipt, before the browser gets a response.

## A question to consider

You delete the post and a delayed retry arrives. How could the site recognize the submission without putting your words back online?
