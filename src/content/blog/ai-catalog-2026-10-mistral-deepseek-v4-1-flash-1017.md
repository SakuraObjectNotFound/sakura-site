---
title: "deepseek-v4-1-flash-1017 on mistral: the output rate record"
description: "The 2026-10-28 catalog entry for deepseek-v4-1-flash-1017 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0036576."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/providers/mistral/models/deepseek-v4-1-flash-1017.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-10-28 的 Models.dev 记录列出了 deepseek-v4-1-flash-1017 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0036576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-1-flash-1017` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.3 |
| output rate (USD per million tokens) | 1.2 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-10-28](https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/providers/mistral/models/deepseek-v4-1-flash-1017.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e50cc75732888ecced66d5b2d2837d31e67640b0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e50cc75732888ecced66d5b2d2837d31e67640b0/models/deepseek/deepseek-v4.1-flash-1017.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0036576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.3 ÷ 1,000,000 = 0.0024576` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

[This month in AI](/ai/month/2026-10/)

## Reflections

Another 1,000 tokens of output add USD 0.0012 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.036576. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
