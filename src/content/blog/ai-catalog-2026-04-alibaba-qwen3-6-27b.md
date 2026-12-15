---
title: "qwen3.6-27b on alibaba: the output rate record"
description: "The model can keep talking. The calculator gets one number. Price 8,192 input and 1,000 output tokens for qwen3.6-27b on alibaba using the 2026-04-27 Models.dev snapshot. Base text cost comes to about USD 0.0085152."
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://github.com/anomalyco/models.dev/blob/fb297153e43f74a75bda866572d8e2c1e7ffe23b/providers/alibaba/models/qwen3.6-27b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "模型可以多聊几句，计算器只报一个数。2026-04-27 的 Models.dev 给 alibaba 上的 qwen3.6-27b 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0085152 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.6-27b` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.6 |
| output rate (USD per million tokens) | 3.6 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-04-27](https://github.com/anomalyco/models.dev/blob/fb297153e43f74a75bda866572d8e2c1e7ffe23b/providers/alibaba/models/qwen3.6-27b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fb297153e43f74a75bda866572d8e2c1e7ffe23b)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0085152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| Output | `1,000 × 3.6 ÷ 1,000,000 = 0.0036` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `alibaba / qwen3.6-27b`, 100 original requests cost USD 0.85152. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.666336. That is USD 0.185184 less.

## A question to consider

For 110 calls to `alibaba / qwen3.6-27b` with 4,096 input tokens each and a budget of USD 0.85152, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
