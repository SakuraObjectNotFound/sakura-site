---
title: "deepseek-v4-pro on deepseek: the input rate record"
description: "The 2026-05-25 catalog entry for deepseek-v4-pro records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00443352."
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://github.com/anomalyco/models.dev/blob/ad654e71da156b98f9e683f889e02bc6e8b8b0b2/providers/deepseek/models/deepseek-v4-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "2026-05-25 的 Models.dev 记录列出了 deepseek-v4-pro 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00443352 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-pro` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.74 | 0.435 |
| output rate (USD per million tokens) | 3.48 | 0.87 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 384000 | 384000 |

[Models.dev · 2026-05-25](https://github.com/anomalyco/models.dev/blob/ad654e71da156b98f9e683f889e02bc6e8b8b0b2/providers/deepseek/models/deepseek-v4-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad654e71da156b98f9e683f889e02bc6e8b8b0b2)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00443352**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.435 ÷ 1,000,000 = 0.00356352` |
| Output | `1,000 × 0.87 ÷ 1,000,000 = 0.00087` |

At the previous rates, the same request would cost USD 0.01773408.

[This month in AI](/ai/month/2026-05/)

## Reflections

Another 1,000 tokens of output add USD 0.00087 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.0443352. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
