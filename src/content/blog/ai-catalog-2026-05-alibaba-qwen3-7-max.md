---
title: "qwen3.7-max on alibaba: the input rate record"
description: "The 2026-05-21 catalog entry for qwen3.7-max records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.02798."
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://github.com/anomalyco/models.dev/blob/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362/providers/alibaba/models/qwen3.7-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-05-21 的 Models.dev 记录列出了 qwen3.7-max 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.02798 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.7-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2.5 |
| output rate (USD per million tokens) | 7.5 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-05-21](https://github.com/anomalyco/models.dev/blob/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362/providers/alibaba/models/qwen3.7-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.02798**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.5 ÷ 1,000,000 = 0.02048` |
| Output | `1,000 × 7.5 ÷ 1,000,000 = 0.0075` |

[This month in AI](/ai/month/2026-05/)

## Reflections

Another 1,000 tokens of output add USD 0.0075 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.2798. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
