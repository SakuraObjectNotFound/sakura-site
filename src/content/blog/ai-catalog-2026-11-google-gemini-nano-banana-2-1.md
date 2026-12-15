---
title: "gemini-nano-banana-2.1 on google: the output rate record"
description: "At google rates in Models.dev on 2026-11-15, gemini-nano-banana-2.1 costs about USD 0.019788 in base text fees for 8,192 tokens in and 1,000 out. Hold the mental maths. Input and output keep separate books."
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-11-15 的 google 记录，gemini-nano-banana-2.1 输入 8,192、输出 1,000 个 token，基础文本费约 0.019788 美元。先别心算，输入和输出各有一本账。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-nano-banana-2.1` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 1.5 |
| output rate (USD per million tokens) | 30 | 7.5 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-nano-banana-2.1.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.019788**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| Output | `1,000 × 7.5 ÷ 1,000,000 = 0.0075` |

At the previous rates, the same request would cost USD 0.042288.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `google / gemini-nano-banana-2.1`, 100 original requests cost USD 1.9788. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.50084. That is USD 0.47796 less.

## A question to consider

For 110 calls to `google / gemini-nano-banana-2.1` with 4,096 input tokens each and a budget of USD 1.9788, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
