---
title: "Give one extracted JSON record two separate checks"
description: "Use a note with only a date and an action to see whether an extractor invents an owner."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "用一张只有日期和事项的便条检查模型是否会补出原文没有的负责人。"
---

## Exercise and reference answer

The note says “Update the price list on Friday. Owner pending.” Require action and owner, allowing a null owner. Candidate A reads {"action":"update price list","owner":"Lee"} and B reads {"action":"update price list","owner":null}. Check keys and types first, then trace each value to the note. Both pass the first check. Only B is supported by the note. Repeat after adding “Lee confirmed ownership.”

[OpenAI · 2024-08-06](https://openai.com/index/introducing-structured-outputs-in-the-api/)

[AI Practice Lab](/ai/lab/)

## Reflections

I would retain both columns in the results. A single pass count hides whether the problem came from the format or the evidence.

## A question to consider

How should the extractor respond if the note names a team but the field accepts only a person?
