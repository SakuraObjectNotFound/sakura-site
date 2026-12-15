---
title: "anthropic.claude-sonnet-4-6 on amazon-bedrock: the context limit record"
description: "Price 8,192 input and 1,000 output tokens for anthropic.claude-sonnet-4-6 on amazon-bedrock using the 2026-03-18 Models.dev snapshot. Base text cost comes to about USD 0.039576. Packing the context window? Save a seat for the bill."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-sonnet-4-6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-03-18 的 Models.dev 给 amazon-bedrock 上的 anthropic.claude-sonnet-4-6 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.039576 美元。把上下文往里塞时，记得给账单也留个座。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `anthropic.claude-sonnet-4-6` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 3 | 3 |
| output rate (USD per million tokens) | 15 | 15 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 64000 | 64000 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-sonnet-4-6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0527f019af878175cf161af5dfe78c72bb311f50)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

At the previous rates, the same request would cost USD 0.039576.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `amazon-bedrock / anthropic.claude-sonnet-4-6`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `amazon-bedrock / anthropic.claude-sonnet-4-6` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
