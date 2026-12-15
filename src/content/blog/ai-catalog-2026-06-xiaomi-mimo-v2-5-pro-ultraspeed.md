---
title: "mimo-v2.5-pro-ultraspeed on xiaomi: the input rate record"
description: "Print a dated receipt for a sample conversation. Price 8,192 input and 1,000 output tokens for mimo-v2.5-pro-ultraspeed on xiaomi using the 2026-06-09 Models.dev snapshot. Base text cost comes to about USD 0.01330056."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/anomalyco/models.dev/blob/3bc08e099110e910b304bf053251050e03f92016/providers/xiaomi/models/mimo-v2.5-pro-ultraspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xiaomi"]
featured: false
draft: false
summaryZh: "给这次对话打一张带日期的小票。2026-06-09 的 Models.dev 给 xiaomi 上的 mimo-v2.5-pro-ultraspeed 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.01330056 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mimo-v2.5-pro-ultraspeed` on xiaomi. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.305 |
| output rate (USD per million tokens) | 2.61 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-06-09](https://github.com/anomalyco/models.dev/blob/3bc08e099110e910b304bf053251050e03f92016/providers/xiaomi/models/mimo-v2.5-pro-ultraspeed.toml) · [Git](https://github.com/anomalyco/models.dev/commit/3bc08e099110e910b304bf053251050e03f92016)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.01330056**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.305 ÷ 1,000,000 = 0.01069056` |
| Output | `1,000 × 2.61 ÷ 1,000,000 = 0.00261` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `xiaomi / mimo-v2.5-pro-ultraspeed`, 100 original requests cost USD 1.330056. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.8750808. That is USD 0.4549752 less.

## A question to consider

For 110 calls to `xiaomi / mimo-v2.5-pro-ultraspeed` with 4,096 input tokens each and a budget of USD 1.330056, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
