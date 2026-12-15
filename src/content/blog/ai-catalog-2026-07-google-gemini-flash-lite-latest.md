---
title: "gemini-flash-lite-latest on google: the input rate record"
description: "At google rates in Models.dev on 2026-07-15, gemini-flash-lite-latest costs about USD 0.003548 in base text fees for 8,192 tokens in and 1,000 out. Hold the mental maths. Input and output keep separate books."
pubDate: 2026-07-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-15", "source": "https://github.com/anomalyco/models.dev/blob/2953fed88b788fe3ba30575beae9f74088aaf508/providers/google/models/gemini-flash-lite-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-07-15 的 google 记录，gemini-flash-lite-latest 输入 8,192、输出 1,000 个 token，基础文本费约 0.003548 美元。先别心算，输入和输出各有一本账。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-flash-lite-latest` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.25 |
| output rate (USD per million tokens) | 0.4 | 1.5 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-07-15](https://github.com/anomalyco/models.dev/blob/2953fed88b788fe3ba30575beae9f74088aaf508/providers/google/models/gemini-flash-lite-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/2953fed88b788fe3ba30575beae9f74088aaf508)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.003548**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 1.5 ÷ 1,000,000 = 0.0015` |

At the previous rates, the same request would cost USD 0.0012192.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `google / gemini-flash-lite-latest`, 100 original requests cost USD 0.3548. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.27764. That is USD 0.07716 less.

## A question to consider

For 110 calls to `google / gemini-flash-lite-latest` with 4,096 input tokens each and a budget of USD 0.3548, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
