---
title: "How an embedding brings two phrasings closer"
description: "A text embedding represents a passage as a vector of numbers. A search system can use distance or similarity between vectors to find related passages that use different wording."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "文本嵌入把一段话表示成一组数字。向量检索用这些数字计算距离或相似度，帮助查找措辞不同但意思接近的材料。"
---

## Worked example

A shop has one FAQ on returns and another on invoice names. Label “Can I send these shoes back?” with the returns policy. Add “Can I send expired goods back?” as a difficult neighbour. The two questions are semantically close but may require different business answers.

[Sentence-BERT · 2019-08-27](https://arxiv.org/abs/1908.10084v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would use similarity to narrow the candidate list. The item category and effective conditions in the retrieved policy determine applicability.

## A question to consider

Where would you filter a retired policy whose embedding remains close to the active version?
