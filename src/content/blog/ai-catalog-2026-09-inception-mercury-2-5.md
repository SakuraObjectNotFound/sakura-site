---
title: "mercury-2.5 on inception: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for mercury-2.5 on inception using the 2026-09-10 Models.dev snapshot. Base text cost comes to about USD 0.00047768. Print a dated receipt for a sample conversation."
pubDate: 2026-09-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-10", "source": "https://github.com/anomalyco/models.dev/blob/28a2974f5568a612398e6d9668f30bbec6061928/providers/inception/models/mercury-2.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "inception"]
featured: false
draft: false
summaryZh: "2026-09-10 的 Models.dev 给 inception 上的 mercury-2.5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00047768 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mercury-2.5` on inception. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.04 |
| output rate (USD per million tokens) | 0.15 |
| context limit (tokens) | 260000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-09-10](https://github.com/anomalyco/models.dev/blob/28a2974f5568a612398e6d9668f30bbec6061928/providers/inception/models/mercury-2.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/28a2974f5568a612398e6d9668f30bbec6061928)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00047768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.04 ÷ 1,000,000 = 0.00032768` |
| Output | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `inception / mercury-2.5`, 100 original requests cost USD 0.047768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0345224. That is USD 0.0132456 less.

## A question to consider

For 110 calls to `inception / mercury-2.5` with 4,096 input tokens each and a budget of USD 0.047768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
