---
title: "kimi-k2.6 on moonshotai: the output rate record"
description: "At moonshotai rates in Models.dev on 2026-04-21, kimi-k2.6 costs about USD 0.0117824 in base text fees for 8,192 tokens in and 1,000 out. Packing the context window? Save a seat for the bill."
pubDate: 2026-04-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-21", "source": "https://github.com/anomalyco/models.dev/blob/b08721206d1b0fda668cedea1cdafbd7a4c50596/providers/moonshotai/models/kimi-k2.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-04-21 的 moonshotai 记录，kimi-k2.6 输入 8,192、输出 1,000 个 token，基础文本费约 0.0117824 美元。把上下文往里塞时，记得给账单也留个座。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `kimi-k2.6` on moonshotai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.95 |
| output rate (USD per million tokens) | 4 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-04-21](https://github.com/anomalyco/models.dev/blob/b08721206d1b0fda668cedea1cdafbd7a4c50596/providers/moonshotai/models/kimi-k2.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b08721206d1b0fda668cedea1cdafbd7a4c50596)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0117824**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.95 ÷ 1,000,000 = 0.0077824` |
| Output | `1,000 × 4 ÷ 1,000,000 = 0.004` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `moonshotai / kimi-k2.6`, 100 original requests cost USD 1.17824. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.868032. That is USD 0.310208 less.

## A question to consider

For 110 calls to `moonshotai / kimi-k2.6` with 4,096 input tokens each and a budget of USD 1.17824, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
