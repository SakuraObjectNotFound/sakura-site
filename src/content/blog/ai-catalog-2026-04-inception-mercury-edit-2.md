---
title: "mercury-edit-2 on inception: the input rate record"
description: "The 2026-04-15 catalog entry for mercury-edit-2 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.002798."
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://github.com/anomalyco/models.dev/blob/7220310828e16c837a793d0e367eb0a5951bbf91/providers/inception/models/mercury-edit-2.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "inception"]
featured: false
draft: false
summaryZh: "2026-04-15 的 Models.dev 记录列出了 mercury-edit-2 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.002798 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mercury-edit-2` on inception. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.25 |
| output rate (USD per million tokens) | 0.75 |
| context limit (tokens) | 128000 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-04-15](https://github.com/anomalyco/models.dev/blob/7220310828e16c837a793d0e367eb0a5951bbf91/providers/inception/models/mercury-edit-2.toml) · [Git](https://github.com/anomalyco/models.dev/commit/7220310828e16c837a793d0e367eb0a5951bbf91)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.002798**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 0.75 ÷ 1,000,000 = 0.00075` |

[This month in AI](/ai/month/2026-04/)

## Reflections

Another 1,000 tokens of output add USD 0.00075 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.02798. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
