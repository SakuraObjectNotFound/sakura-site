---
title: "gpt-6-sol on openai: the output rate record"
description: "The 2026-09-22 catalog entry for gpt-6-sol records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.026384."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-09-22 的 Models.dev 记录列出了 gpt-6-sol 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.026384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-6-sol` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-22](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/67cb71f2b5ea59a6d076a70a509cdbe663e152c7) · [Model TOML](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/models/openai/gpt-6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.026384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[This month in AI](/ai/month/2026-09/)

## Reflections

Another 1,000 tokens of output add USD 0.01 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.26384. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
