---
title: "gemini-3.1-flash-image-preview on google: the context limit record"
description: "A thousand tokens back. Put the question on the scales too. Price 8,192 input and 1,000 output tokens for gemini-3.1-flash-image-preview on google using the 2026-05-20 Models.dev snapshot. Base text cost comes to about USD 0.064096."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "回答按千算，提问也要过秤。2026-05-20 的 Models.dev 给 google 上的 gemini-3.1-flash-image-preview 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.064096 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3.1-flash-image-preview` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.5 |
| output rate (USD per million tokens) | 60 | 60 |
| context limit (tokens) | 131072 | 65536 |
| output limit (tokens) | 32768 | 65536 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/02e452c2e892ddf631393d9d1afa7da0711968ac)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.064096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| Output | `1,000 × 60 ÷ 1,000,000 = 0.06` |

At the previous rates, the same request would cost USD 0.064096.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `google / gemini-3.1-flash-image-preview`, 100 original requests cost USD 6.4096. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 6.82528. That is USD 0.41568 more.

## A question to consider

For 110 calls to `google / gemini-3.1-flash-image-preview` with 4,096 input tokens each and a budget of USD 6.4096, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
