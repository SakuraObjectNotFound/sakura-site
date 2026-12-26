---
title: "在纸上重放一次跨时区的工具调用"
description: "两个时区都说「明天」，说的是同一天吗？在纸上重放会议助手的一次日历查询。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
updatedDate: "2026-12-26"
---

## 日历上的同一个时刻

输入是 2026-02-03T17:30:00Z，日历使用 UTC+08:00。先独立算出日期，再给查日程工具构造 date 参数。参考答案是 2 月 4 日 01:30，参数值为 2026-02-04。保留原始时刻和时区，让审核人可以从请求重算。第二次练习把时刻换成 15:59Z，日期应回到 2 月 3 日。

## 在午夜两侧各放一条请求

为了单独验证日期换算，先把助手换成一段本地函数。把下面的程序存成 `day_test.py`，用 Python 3.13 运行 `python day_test.py`。输入列统一使用 UTC，函数只接受没有时差后缀的时间文本，代码里为它补上 UTC 标记。第二列是目标日历的固定时差。

```python
from datetime import datetime, timedelta, timezone

def day(instant, offset):
    utc = datetime.fromisoformat(instant + "+00:00")
    local = utc.astimezone(timezone(timedelta(hours=offset)))
    return local.date().isoformat()

cases = [
    ("2026-02-03T15:59:59", 8, "2026-02-03"),
    ("2026-02-03T16:00:00", 8, "2026-02-04"),
    ("2026-02-03T17:30:00", -8, "2026-02-03"),
    ("2026-12-31T16:00:00", 8, "2027-01-01"),
]
for instant, offset, expected in cases:
    value = day(instant, offset)
    assert value == expected, (instant, offset, value)
    print(instant, offset, value)
```

```text
2026-02-03T15:59:59 8 2026-02-03
2026-02-03T16:00:00 8 2026-02-04
2026-02-03T17:30:00 -8 2026-02-03
2026-12-31T16:00:00 8 2027-01-01
```

头两行在现实里只相隔一秒，工具参数里的日期却差了一天。把函数里最后一行改为 `return utc.date().isoformat()`，第二行就会触发断言。即使开发机设在东八区，测试依然能抓到这个错误，因为它显式指定了时区。

## “明天”按谁的日历算

在 2 月 3 日 17:30 UTC，东八区的同事已经过了午夜，西八区的提问者仍在 2 月 3 日。提问者说“明天一整天”，指的是西八区 2 月 4 日零点到 5 日零点。换算到东八区，是 4 日 16 点到 5 日 16 点。

如果工具仅接受一个本地日期，查 4 日会漏掉 5 日的前十六小时。若接口会返回当天重叠的所有日程，可以分查两天，按同一场日程的实例 ID 去重。对于有持续时间的日程，保留 `日程开始 < 查询结束` 且 `日程结束 > 查询开始` 的记录。若接口只按开始日期查，还要补查更早开始的跨日活动。保留原始问句、所选时区和查询区间供用户核对。涉及夏令时的城市应按具名时区分别计算两端，固定时差只适合这组练习。

[Python 日期时间类型](https://docs.python.org/3.13/library/datetime.html)

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI 实训室](/zh/ai/lab/)

## 读后有感

西八区的“明天”装进东八区的日历，要借 4 日的尾巴和 5 日的开头。只给确认框留一个日期，填得再工整，也装不下这整天。我会把两地的起止时刻并排放，给约会双方各看一行。

## 思考

仍按这两个固定时差算。西八区的同事定在 2 月 4 日晚上 8 点开会。你在东八区，负责给大家发邀请。标题只写“4 日晚见”，两个人都能准时到吗？两地各写几日几点才清楚？
