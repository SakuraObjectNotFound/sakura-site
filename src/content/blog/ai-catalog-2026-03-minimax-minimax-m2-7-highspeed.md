---
title: "MiniMax-M2.7-highspeed on minimax: the output rate record"
description: "The 2026-03-18 catalog entry for MiniMax-M2.7-highspeed records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0073152."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/380f9dd8eb4e93347e877747c258777c9bce1615/providers/minimax/models/MiniMax-M2.7-highspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
summaryZh: "2026-03-18 的 Models.dev 记录列出了 MiniMax-M2.7-highspeed 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0073152 美元。"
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

Another 1,000 tokens of output add USD 0.0024 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.073152. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
