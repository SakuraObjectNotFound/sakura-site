---
title: "gemini-3-pro-image on google: the output rate record"
description: "The 2026-11-15 catalog entry for gemini-3-pro-image records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.028384."
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-11-15 的 Models.dev 记录列出了 gemini-3-pro-image 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.028384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3-pro-image` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2 | 2 |
| output rate (USD per million tokens) | 120 | 12 |
| context limit (tokens) | 65536 | 65536 |
| output limit (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-3-pro-image.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.028384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 12 ÷ 1,000,000 = 0.012` |

At the previous rates, the same request would cost USD 0.136384.

[This month in AI](/ai/month/2026-11/)

## Reflections

Another 1,000 tokens of output add USD 0.012 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.28384. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
