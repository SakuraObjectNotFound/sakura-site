---
title: "ministral-3b-latest on mistral: the output limit record"
description: "Take a wholesale price list down to the size of a single chat. Price 8,192 input and 1,000 output tokens for ministral-3b-latest on mistral using the 2026-11-23 Models.dev snapshot. Base text cost comes to about USD 0.0009192."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-3b-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "把价目表从批发单位换算成一次聊天。2026-11-23 的 Models.dev 给 mistral 上的 ministral-3b-latest 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0009192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `ministral-3b-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.1 |
| output rate (USD per million tokens) | 0.1 | 0.1 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 128000 | 131072 |

[Models.dev · 2026-11-23](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-3b-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a6dee4f194b473a5c22fc446827eba899604d807) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/models/mistral/ministral-3-3b-instruct-2512.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0009192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.1 ÷ 1,000,000 = 0.0001` |

At the previous rates, the same request would cost USD 0.0009192.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `mistral / ministral-3b-latest`, 100 original requests cost USD 0.09192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.056056. That is USD 0.035864 less.

## A question to consider

For 110 calls to `mistral / ministral-3b-latest` with 4,096 input tokens each and a budget of USD 0.09192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
