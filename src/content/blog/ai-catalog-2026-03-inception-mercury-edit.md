---
title: "mercury-edit on inception: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for mercury-edit on inception using the 2026-03-07 Models.dev snapshot. Base text cost comes to about USD 0.002798. The menu quotes a million tokens. How much for one serving?"
pubDate: 2026-03-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-07", "source": "https://github.com/anomalyco/models.dev/blob/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8/providers/inception/models/mercury-edit.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "inception"]
featured: false
draft: false
summaryZh: "2026-03-07 的 Models.dev 给 inception 上的 mercury-edit 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.002798 美元。按百万标价，问一次究竟花多少？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mercury-edit` on inception. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.25 |
| output rate (USD per million tokens) | 0.75 |
| context limit (tokens) | 128000 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-03-07](https://github.com/anomalyco/models.dev/blob/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8/providers/inception/models/mercury-edit.toml) · [Git](https://github.com/anomalyco/models.dev/commit/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.002798**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 0.75 ÷ 1,000,000 = 0.00075` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `inception / mercury-edit`, 100 original requests cost USD 0.2798. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.19514. That is USD 0.08466 less.

## A question to consider

For 110 calls to `inception / mercury-edit` with 4,096 input tokens each and a budget of USD 0.2798, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
