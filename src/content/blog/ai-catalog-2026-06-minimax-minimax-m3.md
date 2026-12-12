---
title: "MiniMax-M3 on minimax: the input rate record"
description: "The 2026-06-25 catalog entry for MiniMax-M3 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0036576."
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://github.com/anomalyco/models.dev/blob/abcc173390c0b3f5f3095c26de5bb09fe86ec23c/providers/minimax/models/MiniMax-M3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
summaryZh: "2026-06-25 的 Models.dev 记录列出了 MiniMax-M3 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0036576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `MiniMax-M3` on minimax. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.6 | 0.3 |
| output rate (USD per million tokens) | 2.4 | 1.2 |
| context limit (tokens) | 512000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-06-25](https://github.com/anomalyco/models.dev/blob/abcc173390c0b3f5f3095c26de5bb09fe86ec23c/providers/minimax/models/MiniMax-M3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/abcc173390c0b3f5f3095c26de5bb09fe86ec23c)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0036576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.3 ÷ 1,000,000 = 0.0024576` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

At the previous rates, the same request would cost USD 0.0073152.

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `minimax / MiniMax-M3`, 100 original requests cost USD 0.36576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.267168. That is USD 0.098592 less.

## A question to consider

For 110 calls to `minimax / MiniMax-M3` with 4,096 input tokens each and a budget of USD 0.36576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
