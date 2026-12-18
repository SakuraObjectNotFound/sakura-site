---
title: "在纸上重放一次跨时区的工具调用"
description: "两个时区都说「明天」，说的是同一天吗？在纸上重放会议助手的一次日历查询。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

## 日历上的同一个时刻

输入是 2026-02-03T17:30:00Z，日历使用 UTC+08:00。先独立算出日期，再给查日程工具构造 date 参数。参考答案是 2 月 4 日 01:30，参数值为 2026-02-04。保留原始时刻和时区，让审核人可以从请求重算。第二次练习把时刻换成 15:59Z，日期应回到 2 月 3 日。

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI 实训室](/zh/ai/lab/)

## 读后有感

这个用例很小，却能抓住一种常见误差：参数形状完全正确，日期已经跨天。

## 思考

日历时区和提问者时区不同时，界面该让读者看到哪两个日期？
