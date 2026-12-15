---
title: "Reading an MCP tool definition"
description: "Read the label before the assistant reaches for a tool. An MCP name, description and input schema tell you what might get sent where."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "助手伸手去拿工具之前，先读一遍标签。从 MCP 的名称、用途和输入结构，看清它打算把什么发给谁。"
---

## Worked example

Consider a museum tool called lookup_hours. Its schema requires a date string. The caller supplies 2026-01-08 and the service returns that day's opening hours. Write the definition, actual arguments and returned hours on separate lines. The definition helps construct the call. The service record determines whether the museum is closed.

[MCP · Tools · 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)

[AI Glossary](/ai/glossary/)

## Reflections

When reviewing this demo I would trace the response to its source. A correctly formed date can still lead to an outdated schedule.

## A question to consider

What should the service return, and what should the page display, for a valid date whose schedule is pending?
