---
title: "grok-3 on xai: the output rate record"
description: "The model takes the question. The calculator takes the check. At xai rates in Models.dev on 2026-02-17, grok-3 costs about USD 0.039576 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/xai/models/grok-3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。按 Models.dev 2026-02-17 的 xai 记录，grok-3 输入 8,192、输出 1,000 个 token，基础文本费约 0.039576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `grok-3` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 3 |
| output rate (USD per million tokens) | 15 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/xai/models/grok-3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `xai / grok-3`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `xai / grok-3` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
