---
title: "grok-2 on xai: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for grok-2 on xai using the 2026-02-17 Models.dev snapshot. Base text cost comes to about USD 0.026384. The model takes the question. The calculator takes the check."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/xai/models/grok-2.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 给 xai 上的 grok-2 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.026384 美元。模型负责接话，这次请计算器负责接账单。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `grok-2` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/xai/models/grok-2.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.026384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `xai / grok-2`, 100 original requests cost USD 2.6384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.00112. That is USD 0.63728 less.

## A question to consider

For 110 calls to `xai / grok-2` with 4,096 input tokens each and a budget of USD 2.6384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
