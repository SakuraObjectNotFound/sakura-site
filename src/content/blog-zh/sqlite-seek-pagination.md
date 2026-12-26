---
title: "SQLite 翻到第九万条，为什么上一页的文章又回来了？"
description: "在十万行文章表上比较两种分页查询，再在翻页时插入一条记录，检查重复和漏读。"
pubDate: "2026-12-15"
tags: ["技术长文","SQLite","SQL","Pagination"]
featured: false
draft: false
updatedDate: "2026-12-26"
---

读者看完上一页，最后一篇的编号是 10001。点「下一页」，第一篇还是 10001。编辑部当然希望有人重读好文章，但用这种方式显得相当迫切。

我把问题缩成一张十万行的 SQLite 表。第一轮没有任何写入，两种分页办法都取到相同的三篇。第二轮只加一行，差别就出来了。实验还会顺便解释，为什么同样写着「使用索引」的两个查询，翻到深处时工作量差那么多。

## 先给同一秒的稿件排个队

记录只有两列。`ts` 是为了实验编造的发布时间，`id` 是唯一整数。用编号整除三当时间，故意让多篇稿件挤在同一时刻。这比每篇都差一秒的测试更能暴露问题。

约定先按时间倒序，再按编号倒序。上一页末尾保存的是最后一条记录的两列值。下一页要找的记录，或是时间更早，或是时间一样、编号更小。SQLite 的行值比较可以把这两种情况写在同一对括号里，先比较左边，平手时才比较右边。

只把时间塞进游标会怎样？编号 10001、10000 和 9999 的时间都是 3333。上一页如果刚好停在 10001，用「时间小于 3333」继续，就把紧随其后的两篇一并跳过。改成小于等于又会把第一篇请回来。把唯一编号加进排序和比较，才能指出读者刚才停在哪一行。

## 让数据库自己报步数

用 Python 3.12 标准库即可。我在 Python 3.12.3 链接的 SQLite 3.45.1 上运行了下面的程序。把它保存成 `pages.py`，执行 `python3 pages.py`。数据库只在内存里存在。示例中的问号是绑定参数。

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

`OFFSET 89997` 让数据库跳过排在最前面的 89997 篇，再取三篇，依次是 10003、10002、10001。程序把最后一篇的 `(ts, id)` 存在 `last`，值为 `(3333, 10001)`。

从这里才开始计数。接下来两种查法，一种说“跳过前 90000 篇”，另一种说“从这对数之后往下读”。这对数就是读者下次翻页要带回来的游标。输出里每一轮都先印偏移查询，再印游标查询。

第一行是你本机的 SQLite 版本。复跑时这里显示 `3.50.4`，下面的 ID 列表仍然相同。先比对列表，再看回调次数。

```text
3.45.1
([10000, 9999, 9998], 1800)
([10000, 9999, 9998], 0)
[10001, 10000, 9999]
[10000, 9999, 9998]
```

## 零次回调，数据库也干了活

进度处理器大约每执行一百条虚拟机指令回调一次。1800 是回调次数，不能拿来当毫秒、磁盘读取数或者精确的行数。另一条查询连一次回调都没触发，只说明在这次执行中没数到一个回调间隔。换 SQLite 版本或执行计划，数字可能变。

两种查询都能利用已有顺序。偏移查询仍要走过排在前面的九万条才能开始交货。游标给了索引一个可以直接定位的边界。这里用的列都在索引里，省掉了读大段文章正文的成本。换成带摘要、权限和分类的服务，需要拿真实选择条件重新查看 `EXPLAIN QUERY PLAN`，尤其留意是否为排序创建了临时结构。

如果常用查询还要求某个栏目，先试把等值匹配的栏目列放在复合索引前面。再测全站流和单栏目两条路径。一个很适合栏目流的顺序，未必能让全站文章按时间直接读出来。

## 新稿挤进来时，两种承诺不一样

插入的新行比所有旧稿都新。第九万零一个位置现在归上一页末尾那篇所有，所以偏移查询把它又带回来了。游标记住的边界没有移动，仍从 10000 开始。反过来，如果从队首删掉一篇，固定偏移就可能漏过一篇。

这套游标仍然挡不住编辑改时间。假如读过的文章被改成更早发布，它可能跑到边界之后，再出现一次。需要导出一份可复核的历史清单时，我会固定读快照，或者先保存符合条件的编号及版本。让手机用户跨几天一直占着数据库读事务，代价太高。

接口里我还会把筛选条件、排序版本和边界绑定在一起。切换栏目就从第一页开始。每次请求都重新检查访问权限。想知道有没有下一页，额外取一行即可，游标仍用最后一条实际展示的记录。误用那条探路的记录，下一次恰好漏掉它。

## 资料与延伸阅读

[SQLite 行值比较](https://www.sqlite.org/rowvalue.html) · [查询规划](https://www.sqlite.org/queryplanner.html) · [读执行计划](https://www.sqlite.org/eqp.html)

[提交后重试为何重复发帖](/zh/blog/idempotent-retries-sqlite/) · [给工具列表传递游标](/zh/blog/java-tool-result-delivery/#case-java-tool-pagination)

## 读后有感

编号 10001 转个身又见面了，我反倒想找它后面那位。编号 10000 跟它同一秒发布，按时间翻篇，一不小心就把人家留在了两页之间。重读好歹有读者告诉我，漏掉的文章找谁报信呢？

## 思考

按发布时间和编号倒序翻页，第一页停在 10001。编辑把编号 10000 那篇未读稿的发布时间改到今天，排到了第一页最前面。沿原游标继续往后，还看得到它吗？要给人一份从头翻到尾都不漏的导出清单，什么时候就得把名单定下来？
