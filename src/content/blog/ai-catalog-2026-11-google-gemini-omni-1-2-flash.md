---
title: "gemini-omni-1.2-flash on google: the output rate record"
description: "The 2026-11-23 catalog entry for gemini-omni-1.2-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.021288."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://github.com/anomalyco/models.dev/blob/48586eb4973b7d053ad67ea3075fe064f6c767a9/providers/google/models/gemini-omni-1.2-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-11-23 的 Models.dev 记录列出了 gemini-omni-1.2-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.021288 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-omni-1.2-flash` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 1.5 |
| output rate (USD per million tokens) | 12 | 9 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-23](https://github.com/anomalyco/models.dev/blob/48586eb4973b7d053ad67ea3075fe064f6c767a9/providers/google/models/gemini-omni-1.2-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/48586eb4973b7d053ad67ea3075fe064f6c767a9) · [Model TOML](https://github.com/anomalyco/models.dev/blob/48586eb4973b7d053ad67ea3075fe064f6c767a9/models/google/gemini-omni-1.2-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.021288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| Output | `1,000 × 9 ÷ 1,000,000 = 0.009` |

At the previous rates, the same request would cost USD 0.024288.

[This month in AI](/ai/month/2026-11/)

## Reflections

Another 1,000 tokens of output add USD 0.009 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.21288. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
