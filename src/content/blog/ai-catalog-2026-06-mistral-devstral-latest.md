---
title: "devstral-latest on mistral: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for devstral-latest on mistral using the 2026-06-02 Models.dev snapshot. Base text cost comes to about USD 0.0052768. Wrote a novella for a prompt? Let the calculator read it first."
pubDate: 2026-06-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-02", "source": "https://github.com/anomalyco/models.dev/blob/126a481a702a6eaf98a8f52cda7ef8474b2deddb/providers/mistral/models/devstral-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-06-02 的 Models.dev 给 mistral 上的 devstral-latest 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0052768 美元。提示词写成小论文，先让计算器读一遍。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `devstral-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.4 |
| output rate (USD per million tokens) | 2 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-02](https://github.com/anomalyco/models.dev/blob/126a481a702a6eaf98a8f52cda7ef8474b2deddb/providers/mistral/models/devstral-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/126a481a702a6eaf98a8f52cda7ef8474b2deddb)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 2 ÷ 1,000,000 = 0.002` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `mistral / devstral-latest`, 100 original requests cost USD 0.52768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.400224. That is USD 0.127456 less.

## A question to consider

For 110 calls to `mistral / devstral-latest` with 4,096 input tokens each and a budget of USD 0.52768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
