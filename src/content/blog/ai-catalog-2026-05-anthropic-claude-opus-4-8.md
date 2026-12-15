---
title: "claude-opus-4-8 on anthropic: the output rate record"
description: "Before editing for brevity, check which side costs more per token. At anthropic rates in Models.dev on 2026-05-28, claude-opus-4-8 costs about USD 0.06596 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://github.com/anomalyco/models.dev/blob/7ea1d4e15ceaab6b5ac0f4a4a94c3b44387b9e91/providers/anthropic/models/claude-opus-4-8.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "省字之前，先查查哪一边的字更贵。按 Models.dev 2026-05-28 的 anthropic 记录，claude-opus-4-8 输入 8,192、输出 1,000 个 token，基础文本费约 0.06596 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-opus-4-8` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 5 |
| output rate (USD per million tokens) | 25 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-05-28](https://github.com/anomalyco/models.dev/blob/7ea1d4e15ceaab6b5ac0f4a4a94c3b44387b9e91/providers/anthropic/models/claude-opus-4-8.toml) · [Git](https://github.com/anomalyco/models.dev/commit/7ea1d4e15ceaab6b5ac0f4a4a94c3b44387b9e91)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.06596**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 25 ÷ 1,000,000 = 0.025` |

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `anthropic / claude-opus-4-8`, 100 original requests cost USD 6.596. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.0028. That is USD 1.5932 less.

## A question to consider

For 110 calls to `anthropic / claude-opus-4-8` with 4,096 input tokens each and a budget of USD 6.596, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
