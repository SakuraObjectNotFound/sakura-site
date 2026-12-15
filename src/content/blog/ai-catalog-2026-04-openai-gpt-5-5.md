---
title: "gpt-5.5 on openai: the output limit record"
description: "Price 8,192 input and 1,000 output tokens for gpt-5.5 on openai using the 2026-04-26 Models.dev snapshot. Base text cost comes to about USD 0.07096. Print a dated receipt for a sample conversation."
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-04-26 的 Models.dev 给 openai 上的 gpt-5.5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.07096 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.5` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5 |
| output rate (USD per million tokens) | 30 | 30 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 130000 | 128000 |

[Models.dev · 2026-04-26](https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c5c803f4153a6b8c9023115a7827dda805aedebd)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.07096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 30 ÷ 1,000,000 = 0.03` |

At the previous rates, the same request would cost USD 0.07096.

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `openai / gpt-5.5`, 100 original requests cost USD 7.096. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.5528. That is USD 1.5432 less.

## A question to consider

For 110 calls to `openai / gpt-5.5` with 4,096 input tokens each and a budget of USD 7.096, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
