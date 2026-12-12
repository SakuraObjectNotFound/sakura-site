---
title: "What an example communicates in a prompt"
description: "A prompt can specify a task, its boundaries and its output format. A demonstration can also convey an unstated convention, such as when a field should be left empty."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "提示词可以同时交代任务、边界和输出格式。一个例子还会传达没有被明说的习惯，例如什么时候应该留空。"
---

## Worked example

To convert “sent on Monday, tracking number pending” into a service record, say to return null for a missing number and include an example with a made-up number in the expected format. Test with another message containing only a dispatch date. Check whether the model copied the demonstration number into the result.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep a message that resembles the worked example but requires a different answer. It reveals whether the example taught a rule or just supplied a value.

## A question to consider

How would you write separate checks for a formatting convention and a business rule taught by the same example?
