---
title: "Reading an MCP tool definition"
description: "A tool name, description and input schema show which service an assistant intends to call and which arguments it plans to send."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "看懂一个工具的名称、用途和输入结构，才能判断助手接下来准备向哪一个服务发送什么。"
---

## Worked example

Consider a museum tool called lookup_hours. Its schema requires a date string. The caller supplies 2026-01-08 and the service returns that day's opening hours. Write the definition, actual arguments and returned hours on separate lines. The definition helps construct the call. The service record determines whether the museum is closed.

[MCP · Tools · 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

[AI Glossary](/ai/glossary/)

## Reflections

When reviewing this demo I would trace the response to its source. A correctly formed date can still lead to an outdated schedule.

## A question to consider

What should the service return, and what should the page display, for a valid date whose schedule is pending?
