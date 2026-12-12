---
title: "thinkingmachines/Inkling on togetherai: the output rate record"
description: "The 2026-07-17 catalog entry for thinkingmachines/Inkling records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.012242."
pubDate: 2026-07-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/providers/togetherai/models/thinkingmachines/Inkling.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-07-17 的 Models.dev 记录列出了 thinkingmachines/Inkling 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.012242 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `thinkingmachines/Inkling` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1 |
| output rate (USD per million tokens) | 4.05 |
| context limit (tokens) | 524288 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-07-17](https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/providers/togetherai/models/thinkingmachines/Inkling.toml) · [Git](https://github.com/anomalyco/models.dev/commit/35709398f33189b70a83f2278738780648b7a85e) · [Model TOML](https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/models/thinkingmachines/inkling.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.012242**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1 ÷ 1,000,000 = 0.008192` |
| Output | `1,000 × 4.05 ÷ 1,000,000 = 0.00405` |

[This month in AI](/ai/month/2026-07/)

## Reflections

Another 1,000 tokens of output add USD 0.00405 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.12242. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
