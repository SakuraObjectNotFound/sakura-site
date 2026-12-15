---
title: "gpt-5.6-terra on openai: the input rate record"
description: "Print a dated receipt for a sample conversation. Price 8,192 input and 1,000 output tokens for gpt-5.6-terra on openai using the 2026-07-31 Models.dev snapshot. Base text cost comes to about USD 0.028384."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/providers/openai/models/gpt-5.6-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "给这次对话打一张带日期的小票。2026-07-31 的 Models.dev 给 openai 上的 gpt-5.6-terra 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.028384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.6-terra` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2.5 | 2 |
| output rate (USD per million tokens) | 15 | 12 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/providers/openai/models/gpt-5.6-terra.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9b6e58f1e296f12af4d06a04bb216dcf73baba5a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/models/openai/gpt-5.6-terra.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.028384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 12 ÷ 1,000,000 = 0.012` |

At the previous rates, the same request would cost USD 0.03548.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `openai / gpt-5.6-terra`, 100 original requests cost USD 2.8384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.22112. That is USD 0.61728 less.

## A question to consider

For 110 calls to `openai / gpt-5.6-terra` with 4,096 input tokens each and a budget of USD 2.8384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
