---
title: "An agent can get the row count and product set right and still spoil an order"
description: "Use an in-memory SQLite basket to see how row multiplicity exposes a mistake hidden by counts and sets."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["Applied AI","Python","SQLite","Agent evaluation"]
featured: false
draft: false
summaryZh: "在内存 SQLite 里把两只杯子换成两个盖子，练习用行频次找出数据库验收的盲点。"
---

A colleague orders two cups and one lid. The basket stores a row per item. The assistant reports three rows containing cups and lids. Both claims check out, yet the parcel contains just one cup.

[The ThinkingBox training report](https://huggingface.co/blog/microsoft/thinkingbox-training) describes comparing final database state with an expected result. Our first job is to design an incorrect basket that passes two common checks.

## Make two mistakes cancel out

Each quantity is one. The correct rows read cup, cup, lid. In the faulty basket the second cup has become a lid. Both counts are three and both distinct product lists contain cup and lid.

Save as `order_rows.py` and run `python order_rows.py`. The script uses the Python standard library and keeps the database in memory for this run.

```python
import sqlite3
from collections import Counter

db = sqlite3.connect(":memory:")
db.execute("create table basket (sku text, qty integer)")
want = [("cup", 1), ("cup", 1), ("lid", 1)]
for rows in (want, [("cup", 1), ("lid", 1), ("lid", 1)]):
    db.execute("delete from basket")
    db.executemany("insert into basket values (?, ?)", rows)
    got = db.execute("select sku, qty from basket").fetchall()
    print(len(got) == len(want), set(got) == set(want), Counter(got) == Counter(want))
    print("missing", dict(Counter(want) - Counter(got)))
    print("extra", dict(Counter(got) - Counter(want)))
db.close()
```

Read the second result, `True True False`, from left to right.

1. `len` counts rows. Three against three passes.
2. `set` keeps one copy of each distinct row. Both sides have a cup row and a lid row, so this passes too.
3. `Counter` records how often each row occurs. Two cup rows were expected and one arrived. One lid row was expected and two arrived.

The `missing` line shows the absent cup and `extra` shows the surplus lid. Change the input order and the result stays the same.

## Why a two-way difference can miss it

Under [SQLite’s compound query rules](https://www.sqlite.org/lang_select.html), `EXCEPT` removes duplicates from its result. Each table contains both cup and lid, so `EXCEPT` returns no rows in either direction and hides the quantity error. For a SQL check, group by `sku, qty` and include `count(*)` before comparing both directions.

Ask whether the shop accepts a single `("cup", 2)` row. If so, compare quantities aggregated by product. If each line carries a separate gift card, include the gift card ID in the check.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `order_rows.py`

## Reflection

One cup and two lids. If the warehouse ships that basket, the spare lid can break the news to my colleague that their cup isn’t coming. The assistant answers every question truthfully. Cups? Yes. Lids? Yes. Three items? Yes.

## A question to consider

One cup should go home on Monday and one to the office on Tuesday. The dispatch slips swap the addresses. The dates, addresses and cup count all check out separately. What must you compare together on each line to catch the swap?
