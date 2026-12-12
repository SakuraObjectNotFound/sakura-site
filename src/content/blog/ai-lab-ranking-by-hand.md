---
title: "How far down the results do readers have to look?"
description: "Two of three queries find a useful passage in the first five results. Move one hit down two places and calculate the effect on mean reciprocal rank."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "只看前五条，三次查询里有两次找到答案。把其中一次的首条命中从第二位挪到第四位，看看分数变了多少。"
---

A colleague asks which receipts to keep for a work trip by train. The first result links to the expense form. The second lists the documents they need. For this question, the first useful result is in second place.

## Score three queries

Inspect the first five results for each query. If the first relevant result appears at rank `r`, award `1/r`. Give the query zero if none of the five results helps. The mean of those scores is the mean reciprocal rank at five, or MRR@5.

| Query | First useful result | Score |
|---|---|---:|
| A | First | 1 |
| B | Second | 0.5 |
| C | Outside the top five or missing | 0 |

The mean is `(1 + 0.5 + 0) / 3 = 0.5`. Query C still counts in the denominator. Leaving it out gives 0.75 and drops the hardest search from the evaluation.

## Move B to fourth place

Try the calculation before reading on. B now earns `1/4`, giving a mean of `1.25 / 3 ≈ 0.417`. In both runs, two queries out of three found a useful result. The lower score captures the two extra entries someone had to scan.

[TREC-8 Question Answering Track · 1999](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf) · [Back to the AI Practice Lab](/ai/lab/)

## Reflections

Deciding what counts as useful took more thought than the arithmetic. An expense form might be exactly what a first-time traveller needs. Someone looking for the receipt rules has to keep scrolling. I’d store the reason for each judgement alongside its query so the next person can repeat the test.

## A question to consider

If a claim needs evidence from both company policy and local regulations, how would you track whether the second source appeared in the top five?
