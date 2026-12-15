---
title: "claude-opus-4-6 on anthropic: the context limit record"
description: "The output rate steals the show. Keep the input on the ledger too. Price 8,192 input and 1,000 output tokens for claude-opus-4-6 on anthropic using the 2026-03-13 Models.dev snapshot. Base text cost comes to about USD 0.06596."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://github.com/anomalyco/models.dev/blob/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5/providers/anthropic/models/claude-opus-4-6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "输出单价抢镜，别让输入悄悄溜出账本。2026-03-13 的 Models.dev 给 anthropic 上的 claude-opus-4-6 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.06596 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-opus-4-6` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5 |
| output rate (USD per million tokens) | 25 | 25 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-03-13](https://github.com/anomalyco/models.dev/blob/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5/providers/anthropic/models/claude-opus-4-6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.06596**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 25 ÷ 1,000,000 = 0.025` |

At the previous rates, the same request would cost USD 0.06596.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `anthropic / claude-opus-4-6`, 100 original requests cost USD 6.596. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.0028. That is USD 1.5932 less.

## A question to consider

For 110 calls to `anthropic / claude-opus-4-6` with 4,096 input tokens each and a budget of USD 6.596, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
