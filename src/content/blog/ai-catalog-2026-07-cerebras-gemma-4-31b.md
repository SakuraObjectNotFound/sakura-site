---
title: "gemma-4-31b on cerebras: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for gemma-4-31b on cerebras using the 2026-07-01 Models.dev snapshot. Base text cost comes to about USD 0.00960008. The prompt is longer than the reply. Is it pricier too?"
pubDate: 2026-07-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-01", "source": "https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cerebras"]
featured: false
draft: false
summaryZh: "2026-07-01 的 Models.dev 给 cerebras 上的 gemma-4-31b 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00960008 美元。这份样例的输入比回答长，贵的也一定是它吗？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemma-4-31b` on cerebras. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.99 |
| output rate (USD per million tokens) | 1.49 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 40960 |

[Models.dev · 2026-07-01](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fbd0eac493ef91be30dfc1a68291833e5d7c3f17) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/models/google/gemma-4-31b-it.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00960008**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.99 ÷ 1,000,000 = 0.00811008` |
| Output | `1,000 × 1.49 ÷ 1,000,000 = 0.00149` |

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `cerebras / gemma-4-31b`, 100 original requests cost USD 0.960008. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.6099544. That is USD 0.3500536 less.

## A question to consider

For 110 calls to `cerebras / gemma-4-31b` with 4,096 input tokens each and a budget of USD 0.960008, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
