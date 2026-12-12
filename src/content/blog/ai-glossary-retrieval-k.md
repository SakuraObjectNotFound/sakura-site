---
title: "What k counts in a retrieval result"
description: "Two passages in a knowledge base answer your question. Expanding the result list from two to four changes both the evidence you recover and the material the model must read."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "知识库里有两段真正回答问题的文字。你把检索条数从二调到四，召回的证据与交给模型的噪声会一起变化。"
---

## Worked example

Suppose the first four hits are an old price list, current shipping rates, a company profile and a remote-area surcharge. To quote delivery to a remote address you need hits two and four. At k=2 you recover one of two relevant passages. At k=4 recall reaches two out of two, while precision is two out of four.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Glossary](/ai/glossary/)

## Reflections

On the evaluation sheet I would name the missing clause. A document-level hit can hide the absence of the second rule that determines the price.

## A question to consider

If the rate and surcharge move into one passage, how would you relabel the evidence before comparing the two indexes?
