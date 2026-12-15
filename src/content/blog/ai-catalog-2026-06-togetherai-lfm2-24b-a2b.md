---
title: "LiquidAI/LFM2-24B-A2B on togetherai: the output rate record"
description: "Price 5,461 input and 1,000 output tokens for LiquidAI/LFM2-24B-A2B on togetherai using the 2026-06-11 Models.dev snapshot. Base text cost comes to about USD 0.00028383. Hold the mental maths. Input and output keep separate books."
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://github.com/anomalyco/models.dev/blob/8521822a96646343d75923f5405d4b64687943bb/providers/togetherai/models/LiquidAI/LFM2-24B-A2B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-06-11 的 Models.dev 给 togetherai 上的 LiquidAI/LFM2-24B-A2B 记了价。拿 5,461 个输入和 1,000 个输出 token 试算，基础文本费约 0.00028383 美元。先别心算，输入和输出各有一本账。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `LiquidAI/LFM2-24B-A2B` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.03 |
| output rate (USD per million tokens) | 0.12 |
| context limit (tokens) | 32768 |
| output limit (tokens) | 32768 |

[Models.dev · 2026-06-11](https://github.com/anomalyco/models.dev/blob/8521822a96646343d75923f5405d4b64687943bb/providers/togetherai/models/LiquidAI/LFM2-24B-A2B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8521822a96646343d75923f5405d4b64687943bb)

## Cost of a single request

For 5,461 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00028383**.

| Text charge | Calculation in USD |
|---|---|
| Input | `5,461 × 0.03 ÷ 1,000,000 = 0.00016383` |
| Output | `1,000 × 0.12 ÷ 1,000,000 = 0.00012` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `togetherai / LiquidAI/LFM2-24B-A2B`, 100 original requests cost USD 0.028383. With 2,730 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.022209. That is USD 0.006174 less.

## A question to consider

For 110 calls to `togetherai / LiquidAI/LFM2-24B-A2B` with 2,730 input tokens each and a budget of USD 0.028383, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
