---
title: "gpt-5.4-nano on openai: the output rate record"
description: "The 2026-03-17 catalog entry for gpt-5.4-nano records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0028884."
pubDate: 2026-03-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-17", "source": "https://github.com/anomalyco/models.dev/blob/74099b7c9ca592e6606ecb7ad85413d0a6713528/providers/openai/models/gpt-5.4-nano.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-03-17 的 Models.dev 记录列出了 gpt-5.4-nano 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0028884 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.4-nano` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.2 |
| output rate (USD per million tokens) | 1.25 |
| context limit (tokens) | 400000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-03-17](https://github.com/anomalyco/models.dev/blob/74099b7c9ca592e6606ecb7ad85413d0a6713528/providers/openai/models/gpt-5.4-nano.toml) · [Git](https://github.com/anomalyco/models.dev/commit/74099b7c9ca592e6606ecb7ad85413d0a6713528)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0028884**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.2 ÷ 1,000,000 = 0.0016384` |
| Output | `1,000 × 1.25 ÷ 1,000,000 = 0.00125` |

[This month in AI](/ai/month/2026-03/)

## Reflections

Another 1,000 tokens of output add USD 0.00125 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.028884. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
