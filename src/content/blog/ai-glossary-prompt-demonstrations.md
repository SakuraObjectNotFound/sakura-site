---
title: "What an example communicates in a prompt"
description: "See how examples influence missing fields in a support record with no tracking number."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "用一条缺少快递单号的售后记录，检验示例怎样影响字段和空值的填写。"
updatedDate: "2026-12-18"
---

A demonstration pairs an input with a desired output in the prompt. Change one field and see which pattern the model follows.

To convert “sent on Monday, tracking number pending” into a service record, say to return null for a missing number and include an example with a made-up number in the expected format. Test with another message containing only a dispatch date. Check whether the model copied the demonstration number into the result.

[Instruction-Following Eval · 2023-11-14](https://arxiv.org/abs/2311.07911v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would keep a message that resembles the worked example but requires a different answer. It reveals whether the example taught a rule or just supplied a value.

## A question to consider

How would you write separate checks for a formatting convention and a business rule taught by the same example?
