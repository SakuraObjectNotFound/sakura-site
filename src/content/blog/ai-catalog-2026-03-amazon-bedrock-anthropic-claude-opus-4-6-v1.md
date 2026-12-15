---
title: "anthropic.claude-opus-4-6-v1 on amazon-bedrock: the context limit record"
description: "Take a wholesale price list down to the size of a single chat. Price 8,192 input and 1,000 output tokens for anthropic.claude-opus-4-6-v1 on amazon-bedrock using the 2026-03-18 Models.dev snapshot. Base text cost comes to about USD 0.06596."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "把价目表从批发单位换算成一次聊天。2026-03-18 的 Models.dev 给 amazon-bedrock 上的 anthropic.claude-opus-4-6-v1 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.06596 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `anthropic.claude-opus-4-6-v1` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5 |
| output rate (USD per million tokens) | 25 | 25 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0527f019af878175cf161af5dfe78c72bb311f50)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.06596**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 25 ÷ 1,000,000 = 0.025` |

At the previous rates, the same request would cost USD 0.06596.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `amazon-bedrock / anthropic.claude-opus-4-6-v1`, 100 original requests cost USD 6.596. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.0028. That is USD 1.5932 less.

## A question to consider

For 110 calls to `amazon-bedrock / anthropic.claude-opus-4-6-v1` with 4,096 input tokens each and a budget of USD 6.596, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
