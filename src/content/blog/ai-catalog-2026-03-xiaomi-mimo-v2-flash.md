---
title: "mimo-v2-flash on xiaomi: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for mimo-v2-flash on xiaomi using the 2026-03-07 Models.dev snapshot. Base text cost comes to about USD 0.0011192. The menu quotes a million tokens. How much for one serving?"
pubDate: 2026-03-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-07", "source": "https://github.com/anomalyco/models.dev/blob/b8c0c1d3a1afe4cc8b3824a0791558bd4a72c74d/providers/xiaomi/models/mimo-v2-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xiaomi"]
featured: false
draft: false
summaryZh: "2026-03-07 的 Models.dev 给 xiaomi 上的 mimo-v2-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0011192 美元。按百万标价，问一次究竟花多少？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mimo-v2-flash` on xiaomi. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.07 | 0.1 |
| output rate (USD per million tokens) | 0.21 | 0.3 |
| context limit (tokens) | 256000 | 256000 |
| output limit (tokens) | 32000 | 64000 |

[Models.dev · 2026-03-07](https://github.com/anomalyco/models.dev/blob/b8c0c1d3a1afe4cc8b3824a0791558bd4a72c74d/providers/xiaomi/models/mimo-v2-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b8c0c1d3a1afe4cc8b3824a0791558bd4a72c74d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0011192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

At the previous rates, the same request would cost USD 0.00078344.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `xiaomi / mimo-v2-flash`, 100 original requests cost USD 0.11192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.078056. That is USD 0.033864 less.

## A question to consider

For 110 calls to `xiaomi / mimo-v2-flash` with 4,096 input tokens each and a budget of USD 0.11192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
