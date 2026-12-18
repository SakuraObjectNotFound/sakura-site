---
title: "What k counts in a retrieval result"
description: "Compare precision and recall at two and four results for a delivery that attracts a remote-area surcharge."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "把前两条结果扩到四条，分别计算一次召回率和精确率，检查偏远地区运费是否算全。"
updatedDate: "2026-12-18"
---

Top-k selects the first k ranked candidates. Five chunks from one file can occupy all five places. Identify the unit being ranked before interpreting the score.

Suppose the first four hits are an old price list, current shipping rates, a company profile and a remote-area surcharge. To quote delivery to a remote address you need hits two and four. At k=2 you recover one of two relevant passages. At k=4 recall reaches two out of two, while precision is two out of four.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Glossary](/ai/glossary/)

## Reflections

On the evaluation sheet I would name the missing clause. A document-level hit can hide the absence of the second rule that determines the price.

## A question to consider

If the rate and surcharge move into one passage, how would you relabel the evidence before comparing the two indexes?
