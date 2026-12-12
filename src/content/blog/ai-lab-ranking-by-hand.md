---
title: "Score the first relevant search hit by hand"
description: "Three searches all return evidence. Use reciprocal rank to measure how far a reader must scan before finding the first relevant result."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
summaryZh: "三次搜索都找到了资料，但第一条有用结果出现的位置各不相同。用倒数排名检查这三次搜索。"
---

## Exercise and reference answer

Exercise inputs: the first relevant result ranks first for A, second for B and outside the first five for C. Write down the reciprocal of each observed rank and score C as zero. Your values should be 1, 0.5 and 0, averaging 0.5. Move B's hit to fourth place and the mean becomes (1+0.25+0)/3, about 0.417. This measure tracks the first useful result.

[TREC-8 Question Answering Track · 1999](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf)

[AI Practice Lab](/ai/lab/)

## Reflections

Moving one result down by two places changes the score even though the page looks similar. I would use this measure for tasks where one good passage is enough.

## A question to consider

Which additional number would you record for a question requiring two distinct rules?
