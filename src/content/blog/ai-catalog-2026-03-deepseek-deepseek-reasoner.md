---
title: "deepseek-reasoner on deepseek: the output limit record"
description: "Price 8,192 input and 1,000 output tokens for deepseek-reasoner on deepseek using the 2026-03-07 Models.dev snapshot. Base text cost comes to about USD 0.00271376. The menu quotes a million tokens. How much for one serving?"
pubDate: 2026-03-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-07", "source": "https://github.com/anomalyco/models.dev/blob/adb0c0b305f95f34f6328d888225e76c4646210f/providers/deepseek/models/deepseek-reasoner.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "2026-03-07 的 Models.dev 给 deepseek 上的 deepseek-reasoner 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00271376 美元。按百万标价，问一次究竟花多少？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-reasoner` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.28 | 0.28 |
| output rate (USD per million tokens) | 0.42 | 0.42 |
| context limit (tokens) | 128000 | 128000 |
| output limit (tokens) | 128000 | 64000 |

[Models.dev · 2026-03-07](https://github.com/anomalyco/models.dev/blob/adb0c0b305f95f34f6328d888225e76c4646210f/providers/deepseek/models/deepseek-reasoner.toml) · [Git](https://github.com/anomalyco/models.dev/commit/adb0c0b305f95f34f6328d888225e76c4646210f)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00271376**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.28 ÷ 1,000,000 = 0.00229376` |
| Output | `1,000 × 0.42 ÷ 1,000,000 = 0.00042` |

At the previous rates, the same request would cost USD 0.00271376.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `deepseek / deepseek-reasoner`, 100 original requests cost USD 0.271376. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.1723568. That is USD 0.0990192 less.

## A question to consider

For 110 calls to `deepseek / deepseek-reasoner` with 4,096 input tokens each and a budget of USD 0.271376, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
