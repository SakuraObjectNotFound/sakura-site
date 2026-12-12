---
title: "How RAG connects an answer to a passage"
description: "Retrieval-augmented generation retrieves relevant material and supplies it to a model as it composes an answer. The retrieved passage and the claim in the answer can be checked separately."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
summaryZh: "检索增强生成先从资料库取回相关材料，再把材料交给生成模型作答。读者可以分别核对“取到哪一段”和“答案引用了什么”。"
---

## Worked example

Use two fictional museum notices. The old one closes the museum on Mondays. Its replacement opens it on Monday mornings. Save the retrieved notice ID, version and sentence before asking about admission. An old notice points to the index. A wrong answer paired with the current notice calls for inspection of the prompt and response.

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI Glossary](/ai/glossary/)

## Reflections

I would put what the model saw beside what the reader saw. That turns an incorrect answer into a specific debugging question.

## A question to consider

Which additional field would retrieval need if both notices were current for different venues?
