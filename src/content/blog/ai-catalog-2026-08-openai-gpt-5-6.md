---
title: "gpt-5.6 on openai: the input rate record"
description: "The 2026-08-25 catalog entry for gpt-5.6 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.052768."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-08-25 的 Models.dev 记录列出了 gpt-5.6 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.052768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.6` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 4 |
| output rate (USD per million tokens) | 30 | 20 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-08-25](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0b2318a699fb140b7e568228e05d3212c9f095dc) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/models/openai/gpt-5.6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 4 ÷ 1,000,000 = 0.032768` |
| Output | `1,000 × 20 ÷ 1,000,000 = 0.02` |

At the previous rates, the same request would cost USD 0.07096.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.02 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.52768. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
