---
title: "claude-fable-5 on anthropic: the output rate record"
description: "Before editing for brevity, check which side costs more per token. At anthropic rates in Models.dev on 2026-06-09, claude-fable-5 costs about USD 0.13192 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/anomalyco/models.dev/blob/b2780222daf88099fc3c125ee58eee4294ce7971/providers/anthropic/models/claude-fable-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "省字之前，先查查哪一边的字更贵。按 Models.dev 2026-06-09 的 anthropic 记录，claude-fable-5 输入 8,192、输出 1,000 个 token，基础文本费约 0.13192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-fable-5` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 10 |
| output rate (USD per million tokens) | 50 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-06-09](https://github.com/anomalyco/models.dev/blob/b2780222daf88099fc3c125ee58eee4294ce7971/providers/anthropic/models/claude-fable-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b2780222daf88099fc3c125ee58eee4294ce7971)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.13192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 10 ÷ 1,000,000 = 0.08192` |
| Output | `1,000 × 50 ÷ 1,000,000 = 0.05` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `anthropic / claude-fable-5`, 100 original requests cost USD 13.192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 10.0056. That is USD 3.1864 less.

## A question to consider

For 110 calls to `anthropic / claude-fable-5` with 4,096 input tokens each and a budget of USD 13.192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
