---
title: "gpt-6-luna on openai: the output rate record"
description: "The model takes the question. The calculator takes the check. Price 8,192 input and 1,000 output tokens for gpt-6-luna on openai using the 2026-09-22 Models.dev snapshot. Base text cost comes to about USD 0.0013192."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-luna.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。2026-09-22 的 Models.dev 给 openai 上的 gpt-6-luna 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0013192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-6-luna` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.5 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-22](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-luna.toml) · [Git](https://github.com/anomalyco/models.dev/commit/67cb71f2b5ea59a6d076a70a509cdbe663e152c7) · [Model TOML](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/models/openai/gpt-6-luna.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0013192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.5 ÷ 1,000,000 = 0.0005` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `openai / gpt-6-luna`, 100 original requests cost USD 0.13192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.100056. That is USD 0.031864 less.

## A question to consider

For 110 calls to `openai / gpt-6-luna` with 4,096 input tokens each and a budget of USD 0.13192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
