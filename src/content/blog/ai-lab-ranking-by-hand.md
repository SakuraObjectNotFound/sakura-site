---
title: "How far down the results do readers have to look?"
description: "Calculate MRR@5 for three queries with two hits, then move one answer from second to fourth place."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
updatedDate: "2026-12-26"
draft: false
summaryZh: "三次查询只有两次命中。手算 MRR@5，再把其中一条答案从第二名移到第四名，看总分如何变化。"
---

A colleague asks which receipts to keep for a work trip by train. The first result gives only a link to the expense form. The second lists the documents they need. For this question, the first useful result is in second place.

## Score three queries

Inspect the first five results for each query. If the first relevant result appears at rank `r`, award `1/r`. Give the query zero if none of the five results helps. The mean of those scores is the mean reciprocal rank at five, or MRR@5.

| Query | First useful result | Score |
|---|---|---:|
| A | First | 1 |
| B | Second | 0.5 |
| C | Outside the top five or missing | 0 |

The mean is `(1 + 0.5 + 0) / 3 = 0.5`. Query C still counts in the denominator. Leaving it out gives 0.75 and drops the hardest search from the evaluation.

## Move B to fourth place

Try the calculation before reading on. B now earns `1/4`, giving a mean of `1.25 / 3 ≈ 0.417`. In both runs, two queries out of three found a useful result. The lower score captures the two extra entries someone had to scan. If B also needs a second receipt described only at rank six, MRR@5 gives no warning. Track how many required items appear in the first five results as a separate measure.

[TREC-8 Question Answering Track · p. 1](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf#page=1) · [Back to the AI Practice Lab](/ai/lab/)

## Reflections

A link to the expenses form is a fine first result for a new traveller. With a train ticket in hand and a question about receipts, I would rather see the rule first. Beside each query I would write the sentence that lets the reader stop looking. Then I would count the results they had to open.

## A question to consider

You need company policy and the local rules. Three of the top five results are versions of the company policy and the other two are unrelated. What’s missing? Could you tell from the rank of the first relevant result alone?
