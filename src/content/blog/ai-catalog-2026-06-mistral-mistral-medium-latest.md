---
title: "mistral-medium-latest on mistral: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for mistral-medium-latest on mistral using the 2026-06-04 Models.dev snapshot. Base text cost comes to about USD 0.0052768. Wrote a novella for a prompt? Let the calculator read it first."
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-06-04 的 Models.dev 给 mistral 上的 mistral-medium-latest 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0052768 美元。提示词写成小论文，先让计算器读一遍。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mistral-medium-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 0.4 |
| output rate (USD per million tokens) | 7.5 | 2 |
| context limit (tokens) | 262144 | 262144 |
| output limit (tokens) | 262144 | 262144 |

[Models.dev · 2026-06-04](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4bbb2c486f3168c7dd796ec8a9190d243d03cb99) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/models/mistral/mistral-medium-latest.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 2 ÷ 1,000,000 = 0.002` |

At the previous rates, the same request would cost USD 0.019788.

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `mistral / mistral-medium-latest`, 100 original requests cost USD 0.52768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.400224. That is USD 0.127456 less.

## A question to consider

For 110 calls to `mistral / mistral-medium-latest` with 4,096 input tokens each and a budget of USD 0.52768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
