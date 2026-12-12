---
title: "What a required field guarantees"
description: "A ticket summary can pass a format check while its owner is still unknown. Field presence, nullability and supporting evidence answer three different questions."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "工单摘要缺少负责人时，含有必填字段的 JSON 也可能通过格式检查。字段是否存在、值能否为空和内容是否有依据要分别核对。"
---

## Worked example

Require an owner key in every record and allow either a string or null. For “scheduled, assignment pending”, {"owner":null} preserves what the ticket says. An empty object misses the field. A made-up name could pass the shape check while contradicting the ticket. Keep all three examples to exercise parsing and evidence review separately.

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI Glossary](/ai/glossary/)

## Reflections

I prefer to give an unknown owner an explicit value. A report can then count unassigned tickets and a reviewer can see the gap.

## A question to consider

Should “owner assigned but undisclosed” share a value with “assignment pending”?
