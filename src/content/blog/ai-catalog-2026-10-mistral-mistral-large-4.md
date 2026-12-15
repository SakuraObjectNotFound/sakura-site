---
title: "mistral-large-4 on mistral: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for mistral-large-4 on mistral using the 2026-10-30 Models.dev snapshot. Base text cost comes to about USD 0.0078344. Line up the zeroes to price a single call."
pubDate: 2026-10-31
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-30", "source": "https://github.com/anomalyco/models.dev/blob/1ab25cf511cbef29841bab91a794ef2dd62f7795/providers/mistral/models/mistral-large-4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-10-30 的 Models.dev 给 mistral 上的 mistral-large-4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0078344 美元。把长串的零排整齐，就知道一次调用值多少。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mistral-large-4` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.36 | 0.7 |
| output rate (USD per million tokens) | 4.18 | 2.1 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 262144 | 262144 |

[Models.dev · 2026-10-30](https://github.com/anomalyco/models.dev/blob/1ab25cf511cbef29841bab91a794ef2dd62f7795/providers/mistral/models/mistral-large-4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1ab25cf511cbef29841bab91a794ef2dd62f7795) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1ab25cf511cbef29841bab91a794ef2dd62f7795/models/mistral/mistral-large-4.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0078344**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.7 ÷ 1,000,000 = 0.0057344` |
| Output | `1,000 × 2.1 ÷ 1,000,000 = 0.0021` |

At the previous rates, the same request would cost USD 0.01532112.

[This month in AI](/ai/month/2026-10/)

## Reflections

At the recorded rates for `mistral / mistral-large-4`, 100 original requests cost USD 0.78344. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.546392. That is USD 0.237048 less.

## A question to consider

For 110 calls to `mistral / mistral-large-4` with 4,096 input tokens each and a budget of USD 0.78344, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
