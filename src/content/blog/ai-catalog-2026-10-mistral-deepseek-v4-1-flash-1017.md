---
title: "deepseek-v4-1-flash-1017 on mistral: the output rate record"
description: "The model can keep talking. The calculator gets one number. Price 8,192 input and 1,000 output tokens for deepseek-v4-1-flash-1017 on mistral using the 2026-10-28 Models.dev snapshot. Base text cost comes to about USD 0.0036576."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/providers/mistral/models/deepseek-v4-1-flash-1017.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "模型可以多聊几句，计算器只报一个数。2026-10-28 的 Models.dev 给 mistral 上的 deepseek-v4-1-flash-1017 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0036576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-1-flash-1017` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.3 |
| output rate (USD per million tokens) | 1.2 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-10-28](https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/providers/mistral/models/deepseek-v4-1-flash-1017.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e50cc75732888ecced66d5b2d2837d31e67640b0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/models/deepseek/deepseek-v4.1-flash-1017.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0036576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.3 ÷ 1,000,000 = 0.0024576` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

[This month in AI](/ai/month/2026-10/)

## Reflections

At the recorded rates for `mistral / deepseek-v4-1-flash-1017`, 100 original requests cost USD 0.36576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.267168. That is USD 0.098592 less.

## A question to consider

For 110 calls to `mistral / deepseek-v4-1-flash-1017` with 4,096 input tokens each and a budget of USD 0.36576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
