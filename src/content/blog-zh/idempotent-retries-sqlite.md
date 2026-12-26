---
title: "回复已经发出，浏览器却说超时，重试会发两遍吗？"
description: "在 SQLite 里重放一次论坛发帖请求，检查连接中断之后怎样避免同一条留言被保存两次。"
pubDate: "2026-12-15"
tags: ["技术长文","SQLite","API","Transactions"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

你在论坛认真敲了十分钟，点发送，进度圈转了半天，跳出「请求超时」。再点一次，页面上出现两条一模一样的回复。第二条下面很快有人问，怎么还带回声的？

前端禁用按钮能挡住一部分连点。更难的一种情况发生在按钮重新亮起来时。第一条回复已经提交，成功响应却没能送到浏览器。此时用户和客户端都缺一条信息，刚才那件事办成了吗？

## 给一次意图一个编号

假设接口只做一件事，在固定的讨论串里发表纯文本。客户端在第一次发送前生成一个足够随机的请求键，将它和本次草稿一起保留。只要是在确认刚才那次发送，沿用同一个键。用户确实想再发一条相同内容时，另生成一个键。

为什么不用正文摘要当键？两位读者都说「谢谢」，完全合理。同一位读者在不同日期回复相同的字也很正常。正文适合用来检查一次请求有没有中途变样，用它猜用户的意图往往过于热心。

服务端还要明确这张回执归谁。示例把已认证的账号编号和请求键组成主键。真实系统里的账号从会话取得。若同一个接口能回复不同讨论串，还要将目标、操作种类和影响结果的字段纳入请求比对。旧回执也不能替代本次权限验证。

## 把回复和回执放在一个事务里

保存为 `reply.py`，用 Python 3.12 运行 `python3 reply.py`。我用了内存 SQLite，便于重复实验。这里显式控制事务，成功分支只返回回复编号，正好能把接口承诺的结果完整存进回执。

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

在 Python 3.12.3 和 SQLite 3.45.1 上得到下面的输出。

```text
1
key reused with different content
1
2
3
```

第一行前面藏着一次成功。程序第一次调用后故意扔掉了返回值，模拟响应丢失。第二次拿同一把键来问，查到旧回执，返回原编号 1。第三次把正文改掉，服务拒绝。对外 API 可以把这种冲突映射到 409，引导用户确认要不要开始一次新的提交。

第三行也印了个 1。这回读的是 `SELECT count(*) FROM reply`，数的是表里一共有几条回复。程序刚才写入 `next`，还没来得及存回执就故意抛了错。如果两步没能一起撤销，这里就该有两条。

再用 `k2` 提交成功，拿到回复编号 2。最后换另一个账号用相同的 `k1`，得到编号 3。编号连续只是这次小实验的现象，验收时要查的是同一次提交重试后能否拿回原编号。

## 两个请求真的同时到达呢

先查再写容易有一个空隙。两个连接都读到「没有回执」，随后都准备写。这里的 `BEGIN IMMEDIATE` 在查询前就尝试取得写事务。SQLite 同一时间只允许一个写事务，另一个连接可能等待，也可能收到忙错误。复合主键还在数据库层声明了唯一性约束。

本程序在单连接上顺序运行，验证的是重放、冲突和回滚。要测争用，需要两个独立连接打开同一个临时数据库文件。两个各自打开的 `:memory:` 数据库根本没见过对方。测试时可以先让连接甲停在提交前，再让乙尝试开始写事务，分别记录等待和失败。若乙稍后重试整个事务，应沿用旧键。

不要把上传文件、调用模型或等邮件服务放进这个持锁区间。一次缓慢的外部调用会让无关写入也排队。若提交后还得发通知，可以把待发送事件和回复一起落库，再由独立任务投递。任务也可能在投递后、记账前中断，接收方仍需靠稳定事件编号去重。

## 回执什么时候可以扔

我会先问客户端最长可能隔多久再试。隧道里掉线十分钟和离线草稿隔天补发，要求不同。删除回执以后，相同请求在这个设计里会被当成新请求。产品得明确重试有效期，超期时给用户一个先查发布历史的入口。

示例为看清冲突直接保存正文。生产环境里要考虑重复保存内容的成本、删除请求和保留期限。也可以保存经过明确定义的请求摘要与最小必要结果，但字段顺序、空值、换行等规范化规则要在两次请求之间保持一致。

## 资料与延伸阅读

[SQLite 事务](https://www.sqlite.org/lang_transaction.html) · [Python 3.12 数据库接口](https://docs.python.org/3.12/library/sqlite3.html)

[并发发稿与分页](/zh/blog/sqlite-seek-pagination/) · [按副作用决定重试策略](/zh/blog/java-retry-capacity/#case-java-workflow-retry-class)

## 读后有感

“刚才没发出去，我再发一遍。”这话要是原样出现在论坛两次，解释得倒挺周到。验收重试按钮，我会专挑回复和回执的事务已经提交、浏览器还没收到响应的那一刻断开连接。

## 思考

你删掉了那条留言，几秒后迟到的重试又来了。怎样让系统认得这次提交，又不把你删掉的话贴回去？
