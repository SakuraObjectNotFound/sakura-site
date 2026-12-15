---
title: "mimo-v2-pro on xiaomi: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for mimo-v2-pro on xiaomi using the 2026-03-19 Models.dev snapshot. Base text cost comes to about USD 0.011192. The model can keep talking. The calculator gets one number."
pubDate: 2026-03-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-19", "source": "https://github.com/anomalyco/models.dev/blob/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed/providers/xiaomi/models/mimo-v2-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xiaomi"]
featured: false
draft: false
summaryZh: "2026-03-19 的 Models.dev 给 xiaomi 上的 mimo-v2-pro 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.011192 美元。模型可以多聊几句，计算器只报一个数。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mimo-v2-pro` on xiaomi. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1 |
| output rate (USD per million tokens) | 3 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-03-19](https://github.com/anomalyco/models.dev/blob/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed/providers/xiaomi/models/mimo-v2-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.011192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1 ÷ 1,000,000 = 0.008192` |
| Output | `1,000 × 3 ÷ 1,000,000 = 0.003` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `xiaomi / mimo-v2-pro`, 100 original requests cost USD 1.1192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.78056. That is USD 0.33864 less.

## A question to consider

For 110 calls to `xiaomi / mimo-v2-pro` with 4,096 input tokens each and a budget of USD 1.1192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
