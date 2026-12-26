---
title: "Would you notice if Codex changed the denominator?"
description: "An OpenAI survey raises a practical review problem. Recalculate a delivery report and see which decision a green test suite can hide."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"news","eventDate":"2026-12-18","source":"https://openai.com/index/human-oversight-of-ai-research","publisher":"OpenAI"}
tags: ["AI News","OpenAI","Codex","Evaluation"]
featured: false
draft: false
summaryZh: "读 OpenAI 的研究员问卷，用一张配送报表复算两种准时率，找出代码审核中最容易漏掉的决定。"
---

The delivery team reports a jump in on-time performance from 90% to 95.7%. The drivers took their usual routes. The warehouse ran its usual shift. Someone did ask a coding assistant to tidy up the reporting query.

Keep that fictional report in mind while you look at a survey about how much people remember of an agent’s work.

## What the 45% measures

On 18 December, OpenAI published [an internal study of human oversight](https://openai.com/index/human-oversight-of-ai-research). Researchers answered questions about decisions made during a recent Codex session. They could choose one of three actions or indicate that they were unsure or had trouble understanding the question.

The 94 participants supplied 540 comprehension records. Excluding uncertainty, difficulty understanding the question and skips left 266 attempts. About 45% of those attempts were correct. For decisions participants rated most important, they expressed uncertainty less often and got about 51% of their attempts right.

Those figures measure how well respondents could identify what the agent did. Measuring the quality of its code would require a task specification and a check of the outcome. A headline about the percentage of code Codex got right would change the subject of the study.

## What a filter does to a delivery report

Our fictional warehouse promised delivery today on 100 orders. Ninety arrived on time, four arrived late and six were still on the road at closing time.

| Question | Calculation | Result |
| --- | --- | --- |
| What share of today’s commitments did we meet? | 90 / 100 | 90% |
| Of the orders in that group that arrived, what share arrived on time? | 90 / 94 | 95.7% |

Add `WHERE delivered_at IS NOT NULL` before aggregation and six orders disappear from the denominator. A test suite made up entirely of delivered orders gives both queries the same marks.

Try a two-row fixture with the reviewer. One parcel arrived on time. The other is overdue and still in transit. Ask the reviewer to write down 50% or 100% before seeing the query. If the report disagrees, look for the stage at which the second row disappeared.

## Reflection

“Clean up nulls” once seemed like a reasonably precise commit message to me. I would now put “Keep overdue parcels in the denominator” in the review description. A dispatcher can confirm it, a developer can turn it into a test, and the next maintainer can tell why the condition exists.

## A question to consider

Two customers reschedule their deliveries for tomorrow. At what point should today’s denominator become final, and which timestamps would let you reproduce last week’s figures?
