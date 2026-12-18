---
title: "Reading an MCP tool definition"
description: "Design a read-only opening-hours tool and distinguish date validation from the venue’s calendar."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "给场馆写一个只读的开放时间查询，分开验证日期参数和场馆日历。"
updatedDate: "2026-12-18"
---

A tool’s input schema specifies names, types and required fields. A valid date can still fall on a closure day. The venue supplies that part of the answer.

Consider a museum tool called lookup_hours. Its schema requires a date string. The caller supplies 2026-01-08 and the service returns that day's opening hours. Write the definition, actual arguments and returned hours on separate lines. The definition helps construct the call. The service record determines whether the museum is closed.

[MCP · Tools · 2025-11-25](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/specification/2025-11-25/server/tools.mdx)

[AI Glossary](/ai/glossary/)

## Reflections

When reviewing this demo I would trace the response to its source. A correctly formed date can still lead to an outdated schedule.

## A question to consider

What should the service return, and what should the page display, for a valid date whose schedule is pending?
