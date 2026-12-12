---
title: "mistral-medium-latest on mistral: the input rate record"
description: "The 2026-06-04 catalog entry for mistral-medium-latest records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0052768."
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-06-04 的 Models.dev 记录列出了 mistral-medium-latest 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0052768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mistral-medium-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 0.4 |
| output rate (USD per million tokens) | 7.5 | 2 |
| context limit (tokens) | 262144 | 262144 |
| output limit (tokens) | 262144 | 262144 |

[Models.dev · 2026-06-04](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4bbb2c486f3168c7dd796ec8a9190d243d03cb99) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/models/mistral/mistral-medium-latest.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 2 ÷ 1,000,000 = 0.002` |

At the previous rates, the same request would cost USD 0.019788.

[This month in AI](/ai/month/2026-06/)

## Reflections

Another 1,000 tokens of output add USD 0.002 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.052768. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
