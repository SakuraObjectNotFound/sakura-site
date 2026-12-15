---
title: "MiniMax-M2.7-highspeed on minimax: the output rate record"
description: "The menu quotes a million tokens. How much for one serving? Price 8,192 input and 1,000 output tokens for MiniMax-M2.7-highspeed on minimax using the 2026-03-18 Models.dev snapshot. Base text cost comes to about USD 0.0073152."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/380f9dd8eb4e93347e877747c258777c9bce1615/providers/minimax/models/MiniMax-M2.7-highspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
summaryZh: "按百万标价，问一次究竟花多少？2026-03-18 的 Models.dev 给 minimax 上的 MiniMax-M2.7-highspeed 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0073152 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `MiniMax-M2.7-highspeed` on minimax. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.6 |
| output rate (USD per million tokens) | 2.4 |
| context limit (tokens) | 204800 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/380f9dd8eb4e93347e877747c258777c9bce1615/providers/minimax/models/MiniMax-M2.7-highspeed.toml) · [Git](https://github.com/anomalyco/models.dev/commit/380f9dd8eb4e93347e877747c258777c9bce1615)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0073152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| Output | `1,000 × 2.4 ÷ 1,000,000 = 0.0024` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `minimax / MiniMax-M2.7-highspeed`, 100 original requests cost USD 0.73152. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.534336. That is USD 0.197184 less.

## A question to consider

For 110 calls to `minimax / MiniMax-M2.7-highspeed` with 4,096 input tokens each and a budget of USD 0.73152, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
