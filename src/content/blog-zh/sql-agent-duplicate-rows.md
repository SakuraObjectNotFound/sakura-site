---
title: "智能体改完购物篮，为什么总行数和商品集合都对，订单仍然错？"
description: "在内存 SQLite 里把两只杯子换成两个盖子，练习用行频次找出数据库验收的盲点。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Python","SQLite","Agent evaluation"]
featured: false
draft: false
---

给一位同事下单，两只杯子，一个杯盖。系统按单件记行。助手回来报告，购物篮里有三行，商品包括杯子和杯盖。听起来全对，拿到手里却只有一只杯子。

[ThinkingBox 的训练记录](https://huggingface.co/blog/microsoft/thinkingbox-training)把数据库最终状态和预期结果的比较用于评估。沿用这个思路，先设计一份能骗过两项普通检查的错误订单。

## 让两个错误互相抵消

在这张小表里，每行的数量都是 1。正确的行依次是 cup、cup、lid。错误订单里第二个 cup 被换成了 lid。两边总计都是 3，去重后都是 cup、lid。

保存为 `order_rows.py`，执行 `python order_rows.py`。只用 Python 标准库。数据库存在于这次运行的内存里。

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

看第二次打印的 `True True False`，从左往右读。

1. `len` 数行。三行对三行，通过。
2. `set` 把一样的行只留一份。两边都剩一行杯子、一行杯盖，也通过。
3. `Counter` 连重复次数也记。该有两行杯子，实际只有一行。该有一行杯盖，实际却有两行。

再往下，`missing` 是少的那行杯子，`extra` 是多的那行杯盖。调换输入顺序再试，结果不变。

## 为什么双向差集也可能放过它

按 [SQLite 的复合查询规则](https://www.sqlite.org/lang_select.html)，`EXCEPT` 的输出会去重。因为两张表都含有杯子和杯盖，直接做双向 `EXCEPT`，两个查询都会返回空集，数量差异就被掩盖了。如果需要用 SQL 做，可以先按 `sku, qty` 分组并带上 `count(*)`，再比较两个方向。

最后把真实需求问清。允许把两个杯子合成 `("cup", 2)` 一行吗？若允许，应该按商品汇总数量再比。若每行还绑定不同的礼品卡，就得把礼品卡标识也纳入检查。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `order_rows.py`

## 读后有感

一只杯子，两个盖子。仓库要是照这张单子发货，第二个盖子怕是得替我捎句话给同事，您那只杯子还没来。偏偏下单助手问一句答一句，有杯子，有盖子，三件，句句属实。

## 思考

约好周一寄一只杯子到家，周二寄一只到公司。两张发货单把地址对调了。单查日期、地址、杯子总数都能过。得把哪几项放在同一行比，才能拦下这两单？
