---
title: "claude-opus-4-8 on anthropic: the output rate record"
description: "The 2026-05-28 catalog entry for claude-opus-4-8 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.06596."
pubDate: 2026-05-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-28", "source": "https://github.com/anomalyco/models.dev/blob/7ea1d4e15ceaab6b5ac0f4a4a94c3b44387b9e91/providers/anthropic/models/claude-opus-4-8.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "2026-05-28 的 Models.dev 记录列出了 claude-opus-4-8 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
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
