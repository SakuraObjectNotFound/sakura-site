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
You’re back from a work trip by train. You search the company handbook for the receipts you need to keep. The first result has a big “Submit expenses” button. The second lists the receipts. Change the query to “Where do I submit my claim?” and the first result suddenly looks excellent.

Before I score a search, I write down exactly what the person asked. Try this exercise with a fictional travel handbook.

## Cover the sixth result

A needs the claim form. B needs the list of train receipts. C wants the maximum reimbursement for a ticket change. Assume each result contains only what its cell says. In each row, circle the first entry that directly answers the question. Look at the first five cells only. Leave a row unmarked if nothing qualifies.

| Query | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| A | Claim form | Trip request | Hotel rates | Approver | Reasons for rejection | Phone number |
| B | Claim form | Train receipt list | Trip request | Hotel rates | Approver | Phone number |
| C | How to change a ticket | Hotel rates | Train receipt list | Approver | Claim form | Ticket change reimbursement cap |

Watch row C. Knowing how to change a ticket tells you nothing about how much you can claim. The answer really is there, but it’s in sixth place and the reader stopped at five. Keep that search in the record.

## Give each search one score

Count positions from 1. If the first useful result is at rank `r`, give the query its reciprocal, `1/r`. First place earns one point and second place earns half a point. Give a query zero when none of the first five results qualifies. The average over all queries is the mean reciprocal rank at five, or MRR@5.

| Query | Reason | Score |
| --- | --- | ---: |
| A | The first result opens the form | 1 |
| B | The receipt list comes second | 0.5 |
| C | No cap in the first five | 0 |

The mean is `(1 + 0.5 + 0) / 3 = 0.5`. If your spreadsheet skips the blank cell, it can give you 0.75. You can leave a row unmarked when circling answers. Put the zero in when scoring it.

## Two hits both times. Which search took more work?

Swap results two and four in row B. Leave everything else alone. B now earns `1/4`, giving a mean of `1.25 / 3 ≈ 0.417`. Both runs found answers to two of the three questions. The person looking for receipts now has to scan two more entries.

To finish a claim, B needs both the list and the form. Move the form out of the top five and keep the list fourth. The score for the receipt question stays put. To check the whole task, add a separate note saying “One of two required items found in the first five.” Now you know which item to move up.

[TREC-8 Question Answering Track · p. 1](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf#page=1) · [Back to the AI Practice Lab](/ai/lab/)

## Reflections

Make that zero for query C nice and big. Skip it and the average leaps from 0.5 to 0.75. The reimbursement limit is still a mystery. Next time I see a mean like that, I’ll count the queries and check how many came up empty in the first five results.

## A question to consider

Swap the fifth and sixth results for query C. Leave A and B alone. How many queries now have an answer in the top five? Put the new MRR@5 next to 0.5. How much has it gained?
