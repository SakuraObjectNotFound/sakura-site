---
title: "How RAG connects an answer to a passage"
description: "Ask an answer for its papers. Trace a RAG response to the retrieved passages and see which claims the text will vouch for."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "给一句回答查户口。沿着 RAG 找到取回的段落，再读一遍，看原文到底认不认这句话。"
---

## Worked example

Use two fictional museum notices. The old one closes the museum on Mondays. Its replacement opens it on Monday mornings. Save the retrieved notice ID, version and sentence before asking about admission. An old notice points to the index. A wrong answer paired with the current notice calls for inspection of the prompt and response.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put what the model saw beside what the reader saw. That turns an incorrect answer into a specific debugging question.

## A question to consider

Which additional field would retrieval need if both notices were current for different venues?
