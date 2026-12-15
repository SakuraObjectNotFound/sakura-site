---
title: "claude-sonnet-5 on anthropic: the output rate record"
description: "If the model ran a copy shop, what would this job cost? At anthropic rates in Models.dev on 2026-06-30, claude-sonnet-5 costs about USD 0.026384 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-07-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-30", "source": "https://github.com/anomalyco/models.dev/blob/21b403d71fb606da6336dbc34bbb26e811d1c5db/providers/anthropic/models/claude-sonnet-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "如果模型开了家复印店，这单该收多少？按 Models.dev 2026-06-30 的 anthropic 记录，claude-sonnet-5 输入 8,192、输出 1,000 个 token，基础文本费约 0.026384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-sonnet-5` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-06-30](https://github.com/anomalyco/models.dev/blob/21b403d71fb606da6336dbc34bbb26e811d1c5db/providers/anthropic/models/claude-sonnet-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/21b403d71fb606da6336dbc34bbb26e811d1c5db)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.026384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `anthropic / claude-sonnet-5`, 100 original requests cost USD 2.6384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.00112. That is USD 0.63728 less.

## A question to consider

For 110 calls to `anthropic / claude-sonnet-5` with 4,096 input tokens each and a budget of USD 2.6384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
