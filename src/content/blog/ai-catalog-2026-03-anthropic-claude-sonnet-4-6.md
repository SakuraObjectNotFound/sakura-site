---
title: "claude-sonnet-4-6 on anthropic: the context limit record"
description: "Hold the mental maths. Input and output keep separate books. At anthropic rates in Models.dev on 2026-03-13, claude-sonnet-4-6 costs about USD 0.039576 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://github.com/anomalyco/models.dev/blob/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5/providers/anthropic/models/claude-sonnet-4-6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "先别心算，输入和输出各有一本账。按 Models.dev 2026-03-13 的 anthropic 记录，claude-sonnet-4-6 输入 8,192、输出 1,000 个 token，基础文本费约 0.039576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-sonnet-4-6` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 3 | 3 |
| output rate (USD per million tokens) | 15 | 15 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 64000 | 64000 |

[Models.dev · 2026-03-13](https://github.com/anomalyco/models.dev/blob/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5/providers/anthropic/models/claude-sonnet-4-6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

At the previous rates, the same request would cost USD 0.039576.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `anthropic / claude-sonnet-4-6`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `anthropic / claude-sonnet-4-6` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
