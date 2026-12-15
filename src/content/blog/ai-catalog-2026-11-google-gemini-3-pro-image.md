---
title: "gemini-3-pro-image on google: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for gemini-3-pro-image on google using the 2026-11-15 Models.dev snapshot. Base text cost comes to about USD 0.028384. A long question and a short answer. Which side runs up the bill?"
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-11-15 的 Models.dev 给 google 上的 gemini-3-pro-image 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.028384 美元。长问题、短回答，账单偏向哪一头？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3-pro-image` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2 | 2 |
| output rate (USD per million tokens) | 120 | 12 |
| context limit (tokens) | 65536 | 65536 |
| output limit (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-3-pro-image.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.028384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 12 ÷ 1,000,000 = 0.012` |

At the previous rates, the same request would cost USD 0.136384.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `google / gemini-3-pro-image`, 100 original requests cost USD 2.8384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.22112. That is USD 0.61728 less.

## A question to consider

For 110 calls to `google / gemini-3-pro-image` with 4,096 input tokens each and a budget of USD 2.8384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
