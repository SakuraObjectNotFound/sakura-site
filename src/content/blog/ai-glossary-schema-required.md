---
title: "What a required field guarantees"
description: "An unassigned task shows why a missing property and an explicit null can lead to different validation results."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "负责人尚未确定，字段缺失和明确填入 null 会带来不同的校验结果。"
updatedDate: "2026-12-18"
---

In JSON Schema, required lists the properties an object must contain. The schema for each property determines what values it may take.

Require an owner key in every record and allow either a string or null. For “scheduled, assignment pending”, {"owner":null} preserves what the ticket says. An empty object misses the field. A made-up name could pass the shape check while contradicting the ticket. Keep all three examples to exercise parsing and evidence review separately.

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI Glossary](/ai/glossary/)

## Reflections

I prefer to give an unknown owner an explicit value. A report can then count unassigned tickets and a reviewer can see the gap.

## A question to consider

Should “owner assigned but undisclosed” share a value with “assignment pending”?
