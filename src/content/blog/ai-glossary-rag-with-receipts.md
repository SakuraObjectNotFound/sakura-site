---
title: "How RAG connects an answer to a passage"
description: "Two notices disagree on opening hours. Trace the answer from retrieval through selection to a supporting passage."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "两份开馆公告给出不同答案。沿检索、筛选和引用三个步骤找出当前有效的依据。"
updatedDate: "2026-12-18"
---

Retrieval-augmented generation supplies retrieved material to the model for a particular answer. A valid notice number still needs a passage that supports the claim.

Use two fictional museum notices. The old one closes the museum on Mondays. Its replacement opens it on Monday mornings. Save the retrieved notice ID, version and sentence before asking about admission. An old notice points to the index. A wrong answer paired with the current notice calls for inspection of the prompt and response.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put what the model saw beside what the reader saw. That turns an incorrect answer into a specific debugging question.

## A question to consider

Which additional field would retrieval need if both notices were current for different venues?
