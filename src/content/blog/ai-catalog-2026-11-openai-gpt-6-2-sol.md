---
title: "gpt-6.2-sol on openai: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for gpt-6.2-sol on openai using the 2026-11-17 Models.dev snapshot. Base text cost comes to about USD 0.026384. Wrote a novella for a prompt? Let the calculator read it first."
pubDate: 2026-11-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-17", "source": "https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-11-17 的 Models.dev 给 openai 上的 gpt-6.2-sol 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.026384 美元。提示词写成小论文，先让计算器读一遍。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-6.2-sol` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-11-17](https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/2dbda9a2febeb5f62e116729ea0288ca75230129) · [Model TOML](https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/models/openai/gpt-6.2-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.026384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `openai / gpt-6.2-sol`, 100 original requests cost USD 2.6384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.00112. That is USD 0.63728 less.

## A question to consider

For 110 calls to `openai / gpt-6.2-sol` with 4,096 input tokens each and a budget of USD 2.6384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
