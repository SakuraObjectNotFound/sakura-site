---
title: "一个 301 怎样挡住整批新文章？本站搜索索引的本地复盘"
description: "阅读目录有 2,427 条记录，应该抓正文的只有 285 条。用一次本地复现和一份 SQLite 练习，看懂分类、断点续取和整批切换。"
pubDate: "2026-12-26"
updatedDate: "2026-12-27"
firstPublished: "2026-12-26"
tags: ["SQLite", "Search", "Python", "Engineering"]
featured: false
draft: false
---

我在检查本站文章合并后的搜索逻辑时，遇到两份看上去很矛盾的清单。12 月 22 日版本的中文阅读目录有 2,427 条记录，独立文章和阅读室页面加起来却只有 285 篇。相差的 2,142 条，正好是实验室里的对照样本。

这次复盘针对仓库代码和本地构建，线上 GCP 的实际索引状态要另查服务日志。浏览器里的站内搜索和后台问答检索也走不同路径。前者可以直接读目录，后者还要给目录项取一段正文。

## 把 2,427 条缩到两条

用浏览器打开一条旧样本链接，网站回一句“请去实验室”，浏览器照着新地址又访问了一次。这里的“请去实验室”就是 HTTP 301，表示地址已永久变更。旧同步程序按目录编号拼出地址，取页函数只访问这个地址。接到 301，它就把跳转交给上层处理。

第一条是假设的样本，标着 `record: true`。第二条是有独立正文的阅读室文章。我用替身让第一个地址抛出代表 301 的异常，第二个返回一段正常 HTML。在空的内存数据库上运行旧同步函数，收录条数是 0。加上样本过滤后用同一输入重跑，条数变成 1。

这只说明本轮更新可以被一个异常打断。若库里已有旧索引，读者可能仍能搜到以前的文章，页面看起来一直正常。更有用的检查是选一篇刚发布的文章，用独有的题目短语去查。

还有一种漏收，抓取日志里连报错都没有。练习目录里，老文章 `intro` 当年压根没填 `record`，样本 `sample` 填了 `true`，新文章 `guide` 填了 `false`。只收明确写着 `false` 的条目，老文章就没了。这份目录约定，只有标成 `true` 的才跳过。再打印一次，应该看到 `intro, guide`。

## 跳过样本以后，还要处理真的断网

假设两篇新文章中第一篇已经取回，第二篇连接失败。下一轮若重头开始抓，第一篇就白跑了一遍。若先清空正式表再取第二篇，读者会短暂看到一个残缺的目录。

下面这段练习已经把样本滤掉了。`fetch` 里虽写着 `301`，这回走不到那一行。试着跟一跟 `intro` 的去向。第一次抓到它，先存进暂存表 `stage`。随后 `guide` 断网，读者查的 `live` 表还是旧版。第二次只要补齐 `guide`，就能在同一个事务里删旧、写新。两步要么一起生效，要么都撤回。

保存为 `refresh_test.py`，运行 `python refresh_test.py`。用的是 Python 3.13 自带的 SQLite，两个表都在内存里。两次抓取在同一次程序运行里完成。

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

输出里的 intro 只取了一次，guide 取了两次，sample 一次都没取。第一次失败时，旧版仍可见。第二次完成后，读者看到的是两篇新稿。你还可以在删除正式表内容之后、插入之前故意抛出一次异常，捕获它后查询 live，检验事务能否回滚。

## 真正的目录每天都在变

练习假定输入清单固定，所以凭编号就能复用暂存结果。本站的实际实现还要核对修订标记。换掉正文中的一条错误算式，标题、作者和发布日期都可以原样保留。构建时对摘要和正文生成版本标记，取页程序再结合标题、署名和日期判断哪些内容要重取。

每种语言每轮最多取五篇。若 285 篇全部需要刷新，至少要 57 轮。若每五分钟启动一轮，从第 1 轮开始到第 57 轮开始，间隔是 56 × 5 = 280 分钟。新稿若刚好错过一次调度，首轮还要等近 5 分钟。最后一轮的执行时间和失败后的重试要另算。正式表保留旧结果的代价，就是某一篇迟迟取不到时，其他新文章也会等待。遇到持续失败的地址，需要先查它的发布状态。

还有一道保护容易漏掉。原来 324 个条目合进 58 篇专题，目录变短有充分依据。同步器要先核对新专题列出的旧章节编号，再检查剩余目录是否异常缩水。直接放宽所有缩量检查，会让一份只传到一半的目录也有机会覆盖旧库。

## 代码与参考

- [objectnotfound · corpus.py · 0c3e1786](https://github.com/SakuraObjectNotFound/sakura-site/blob/0c3e1786/backend/search/corpus.py)
- [Python 3.13 · SQLite connection context manager](https://docs.python.org/3.13/library/sqlite3.html#how-to-use-the-connection-context-manager)
- [SQLite · Transactions](https://www.sqlite.org/lang_transaction.html)

[下载本期练习代码和实测输出](/downloads/objectnotfound-labs-20261226.zip) · `refresh_test.py`

## 读后有感

书签里多留几条旧链接，我没什么意见。换到抓取清单，2,142 条实验记录一字排开，想想前面那几篇新稿还在排队，我又舍不得给它们一篇一篇地发号了。

## 思考

一篇旧稿今天改正了一道算式，发布日期没动。搜索连续两天没抓到新版，摘要里还是那个错数。若其余新稿先上线，这条旧结果该怎么处理？只在旁边印发布日期，读者看得出哪里没跟上吗？
