---
title: "MCP 工具声明里有哪些信息"
description: "给场馆写一个只读的开放时间查询，分开验证日期参数和场馆日历。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

工具的输入结构约定参数名、类型和必填项。符合格式的日期也可能碰上闭馆日，开放时间要到业务系统里查。

给展览馆写一个查开放时间的工具。名称用 lookup_hours，输入要求一个日期字符串。调用者提交 2026-01-08，服务再返回当日的时段。演练时把工具声明、实际请求和真实返回值分三行写下来。声明能帮助填写请求，某天是否闭馆仍由服务记录决定。

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我在审核演示时会找返回值的出处。模型可以正确填写日期，同时拿到一份过期的排班表。

## 思考

如果日期合法但尚未公布排班，服务应该返回什么，页面又该显示什么？
