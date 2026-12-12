---
title: "xai.grok-4.6 on amazon-bedrock: the input rate record"
description: "The 2026-08-19 catalog entry for xai.grok-4.6 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0246224."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/providers/amazon-bedrock/models/xai.grok-4.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-08-19 的 Models.dev 记录列出了 xai.grok-4.6 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0246224 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `xai.grok-4.6` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2.2 |
| output rate (USD per million tokens) | 6.6 |
| context limit (tokens) | 500000 |
| output limit (tokens) | 500000 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/providers/amazon-bedrock/models/xai.grok-4.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/10b6f981589e460fc367dd84b6d9e2b482b2525f) · [Model TOML](https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/models/xai/grok-4.6.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0246224**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.2 ÷ 1,000,000 = 0.0180224` |
| Output | `1,000 × 6.6 ÷ 1,000,000 = 0.0066` |

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.0066 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.246224. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
