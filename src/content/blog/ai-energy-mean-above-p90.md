---
title: "How can average electricity use per AI request exceed the 90th percentile?"
description: "Ten observations explain the gap between the mean, median and P90 in OpenAI’s July sample of electricity and water use."
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"news","eventDate":"2026-12-09","source":"https://openai.com/index/how-much-water-and-electricity-does-ai-use","publisher":"OpenAI"}
tags: ["AI News","OpenAI","Statistics","Inference"]
featured: false
draft: false
summaryZh: "用十个数复算均值、中位数和 P90，再看 OpenAI 的七月样本能回答哪些用电和用水问题。"
---

You’re proofreading a table. The mean is 2.9 watt-hours per request and the 90th percentile is only 2.7. Before you swap the columns, suppose both numbers are right. Which requests could be pulling the average up?

Both figures come from [OpenAI’s estimates of water and electricity use](https://openai.com/index/how-much-water-and-electricity-does-ai-use), published on 9 December. The same table gives a median of just 0.33 watt-hours per request.

## Try it with ten slips of paper

Write 1 on each of eight slips. Put 2 and 30 on the remaining two. Treat the numbers as watt-hours and arrange them in ascending order. These invented observations make the ranks easy to count.

| Statistic | Calculation | Result |
| --- | --- | --- |
| Median | Average the fifth and sixth slips | 1 |
| P90 | Take the ninth slip using the nearest-rank method | 2 |
| Mean | Divide the total of 40 by 10 | 4 |

Change the last slip from 30 to 60. The ninth slip stays put while the mean rises to 7. One large job can pull the two measures apart. Some spreadsheet functions interpolate between ranks. Small samples make that choice particularly visible, so label the method in the sheet. For example, one linear convention locates P90 at position `1 + (10 − 1) × 0.9 = 9.1`. Before the change, it gives `2 + 0.1 × (30 − 2) = 4.8` watt-hours. Compare rank conventions before questioning the data.

## Check the units before estimating a total

The study sampled ChatGPT and Codex requests in July 2026. One request may involve several steps and carries a share of cooling and standby costs. If another thousand requests had the same mix of work, the reported mean would suggest about 2,900 watt-hours, or 2.9 kilowatt-hours. Before applying that estimate to a batch, check how many of your jobs involve lengthy coding sessions.

The sample covered just over a quarter of OpenAI’s inference capacity. The headline figures exclude training, API traffic, chip manufacturing and data centre construction. An estimate for a thousand API calls would need data covering that traffic.

## Give water two columns

The study separates water consumed at data centres from water consumed in electricity generation. The latter covers US sites only. Each column’s median may describe a different request. To find the median combined consumption, add the paired observations for each request first, then sort the totals.

## Reflection

Change the 60 on the slip back to 30. It takes one place out of ten and accounts for three quarters of the electricity. If I ever get a bill like that, leave room on the back for what the request was doing. Two more decimal places won’t tell me.

## A question to consider

Next month there will be twice as many short questions and the same number of long tasks. All you have is this month’s overall average energy use per request. Assuming each group keeps its own average, which figures would you look up for each group to estimate next month’s total energy use?
