---
title: "claude-opus-5 on anthropic: the output rate record"
description: "The 2026-07-24 catalog entry for claude-opus-5 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.06596."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "2026-07-24 的 Models.dev 记录列出了 claude-opus-5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-opus-5` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 5 |
| output rate (USD per million tokens) | 25 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-07-24](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/342b5572a06735d0efa8c3c419589051199459d8) · [Model TOML](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/models/anthropic/claude-opus-5.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.06596**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 25 ÷ 1,000,000 = 0.025` |

[This month in AI](/ai/month/2026-07/)

## Reflections

Another 1,000 tokens of output add USD 0.025 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.6596. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
