---
title: "What an example communicates in a prompt"
description: "You meant to teach the format. The model picked up your catchphrase too. Spot the unwritten rules hiding in a prompt example."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "你只想示范输出格式，助手连你的口头禅也学了。拆开一个提示词样例，找出顺手教出去的那些规矩。"
---

## Worked example

To convert “sent on Monday, tracking number pending” into a service record, say to return null for a missing number and include an example with a made-up number in the expected format. Test with another message containing only a dispatch date. Check whether the model copied the demonstration number into the result.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep a message that resembles the worked example but requires a different answer. It reveals whether the example taught a rule or just supplied a value.

## A question to consider

How would you write separate checks for a formatting convention and a business rule taught by the same example?
