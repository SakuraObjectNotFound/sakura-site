---
title: "claude-opus-4-6 on anthropic: the context limit record"
description: "The 2026-03-13 catalog entry for claude-opus-4-6 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.06596."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://github.com/anomalyco/models.dev/blob/ee63449aa5aadb5f2a7cedd28fe1524a12ba76f5/providers/anthropic/models/claude-opus-4-6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "2026-03-13 的 Models.dev 记录列出了 claude-opus-4-6 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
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

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

At the previous rates, the same request would cost USD 0.06596.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would test the revised context limit of 1000000 and keep the previous boundary of 200000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
