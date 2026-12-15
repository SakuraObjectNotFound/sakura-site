---
title: "grok-4.20-0309-reasoning on xai: the context limit record"
description: "Line up the zeroes to price a single call. Price 8,192 input and 1,000 output tokens for grok-4.20-0309-reasoning on xai using the 2026-06-09 Models.dev snapshot. Base text cost comes to about USD 0.01274."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-0309-reasoning.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。2026-06-09 的 Models.dev 给 xai 上的 grok-4.20-0309-reasoning 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.01274 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `grok-4.20-0309-reasoning` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.25 | 1.25 |
| output rate (USD per million tokens) | 2.5 | 2.5 |
| context limit (tokens) | 2000000 | 1000000 |
| output limit (tokens) | 30000 | 30000 |

[Models.dev · 2026-06-09](https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-0309-reasoning.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b6e8a23d766e720bf00882d9707670184d336fe6)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.01274**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.25 ÷ 1,000,000 = 0.01024` |
| Output | `1,000 × 2.5 ÷ 1,000,000 = 0.0025` |

At the previous rates, the same request would cost USD 0.01274.

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `xai / grok-4.20-0309-reasoning`, 100 original requests cost USD 1.274. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.8382. That is USD 0.4358 less.

## A question to consider

For 110 calls to `xai / grok-4.20-0309-reasoning` with 4,096 input tokens each and a budget of USD 1.274, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
