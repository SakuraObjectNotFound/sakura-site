---
title: "gemini-4-live on google: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for gemini-4-live on google using the 2026-12-03 Models.dev snapshot. Base text cost comes to about USD 0.010644. A good reason to dig up an old receipt. Rates have dates."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-12-03 的 Models.dev 给 google 上的 gemini-4-live 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.010644 美元。这次翻旧账有个好理由，费率得看日期。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-4-live` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.75 |
| output rate (USD per million tokens) | 4.5 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a52a4d07ed9fe7a72a170575bc80230147982ae4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/models/google/gemini-4-live.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.010644**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.75 ÷ 1,000,000 = 0.006144` |
| Output | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `google / gemini-4-live`, 100 original requests cost USD 1.0644. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.83292. That is USD 0.23148 less.

## A question to consider

For 110 calls to `google / gemini-4-live` with 4,096 input tokens each and a budget of USD 1.0644, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
