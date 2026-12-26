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

The `delivered_at` column holds the delivery time. The six orders still on the road have no such time, represented by `NULL`. The filter `WHERE delivered_at IS NOT NULL` keeps only rows with a delivery time. Filtering before counting leaves 94 of the 100 orders, with the same 90 on time. If all test orders have arrived, removing the filter makes no visible difference.

## Run the report on two orders and remove one line

Paste this into an empty SQLite query window. Both orders were due today. Times are hours on the same day in one time zone. A was due at 10 and arrived at 9. B was due at 11 and was still in transit at the end of the day. Before running the query, write down the rate you expect for all promises due today.

```sql
WITH due_today(id, promised_at, delivered_at) AS (
  VALUES ('A', 10, 9), ('B', 11, NULL)
)
SELECT COUNT(*) AS orders_counted,
       100.0 * SUM(CASE WHEN delivered_at <= promised_at
                        THEN 1 ELSE 0 END) / COUNT(*) AS on_time_pct
FROM due_today
WHERE delivered_at IS NOT NULL;
```

You get one order and 100%. Replace the last two lines with `FROM due_today;` and run again. Now you get two orders and 50%. A’s delivery record never changed. The first run excluded B. The second counted it in the total while the number of on-time deliveries stayed at one.

Now try a late delivery for B, say at noon. Decide which counts should include it before handing the result to the reviewer.

## Reflection

I’d print the order count right next to the percentage. A bare 100% can take a while to question. If we took two orders and the report shows one, I want to go looking for B straight away.

## A question to consider

Replace B’s NULL with 12 and run the query with and without the filter. What on-time rate do you get each time? Which kind of order would a test using this pair alone overlook?
