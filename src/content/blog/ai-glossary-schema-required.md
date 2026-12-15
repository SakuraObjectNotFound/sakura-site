---
title: "What a required field guarantees"
description: "The JSON has an owner field. Does anybody actually own the ticket? Check presence, value and evidence separately."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "JSON 里有「负责人」，可谁愿意认领这张工单？把必填字段、有效值和原文依据分开验一遍。"
---

## Worked example

Require an owner key in every record and allow either a string or null. For “scheduled, assignment pending”, {"owner":null} preserves what the ticket says. An empty object misses the field. A made-up name could pass the shape check while contradicting the ticket. Keep all three examples to exercise parsing and evidence review separately.

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI Glossary](/ai/glossary/)

## Reflections

I prefer to give an unknown owner an explicit value. A report can then count unassigned tickets and a reviewer can see the gap.

## A question to consider

Should “owner assigned but undisclosed” share a value with “assignment pending”?
