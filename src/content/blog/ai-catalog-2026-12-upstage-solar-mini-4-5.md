---
title: "solar-mini-4-5 on upstage: the output rate record"
description: "The model takes the question. The calculator takes the check. Price 8,192 input and 1,000 output tokens for solar-mini-4-5 on upstage using the 2026-12-08 Models.dev snapshot. Base text cost comes to about USD 0.0012192."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://github.com/anomalyco/models.dev/blob/0dcd4840951b3c545b5216b7fbfaab53c6dfd7fc/providers/upstage/models/solar-mini-4-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "upstage"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。2026-12-08 的 Models.dev 给 upstage 上的 solar-mini-4-5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0012192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `solar-mini-4-5` on upstage. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.4 |
| context limit (tokens) | 524288 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-12-08](https://github.com/anomalyco/models.dev/blob/0dcd4840951b3c545b5216b7fbfaab53c6dfd7fc/providers/upstage/models/solar-mini-4-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0dcd4840951b3c545b5216b7fbfaab53c6dfd7fc) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0dcd4840951b3c545b5216b7fbfaab53c6dfd7fc/models/upstage/solar-mini-4-5.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0012192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `upstage / solar-mini-4-5`, 100 original requests cost USD 0.12192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.089056. That is USD 0.032864 less.

## A question to consider

For 110 calls to `upstage / solar-mini-4-5` with 4,096 input tokens each and a budget of USD 0.12192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
