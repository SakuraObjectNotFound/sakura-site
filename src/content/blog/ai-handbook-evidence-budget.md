---
title: "Set an evidence budget for a knowledge-base answer"
description: "Before setting a retrieval limit for a delivery assistant, list the evidence required to answer a customer."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "handbook"}
tags: ["AI Pink Book", "AI"]
featured: false
draft: false
summaryZh: "给门店做配送问答时，先列出答案需要哪些证据，再决定每次检索多少段。"
---

## A working method

A customer asks whether a cake can reach an outlying address on Sunday. The answer needs a delivery zone, a Sunday schedule and a refrigerated-goods rule. Give each one a slot for a passage ID and effective date. With only the first two filled, report those findings and ask the store to verify refrigeration. Sample five answers a week and count which slot is most often empty.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Pink Book](/ai/handbook/)

## Reflections

The most useful finding for me would be that the refrigeration clause repeatedly goes missing. It points to a specific gap in the collection.

## A question to consider

Who has authority to settle a conflict between two versions of a delivery rule?
