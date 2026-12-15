---
title: "claude-fable-5-1 on anthropic: the output rate record"
description: "Which line on the bill grows when you ask for more detail? Price 8,192 input and 1,000 output tokens for claude-fable-5-1 on anthropic using the 2026-09-02 Models.dev snapshot. Base text cost comes to about USD 0.13192."
pubDate: 2026-09-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-02", "source": "https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/anthropic/models/claude-fable-5-1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "一句“再详细点”，会让账单的哪一栏长高？2026-09-02 的 Models.dev 给 anthropic 上的 claude-fable-5-1 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.13192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-fable-5-1` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 10 |
| output rate (USD per million tokens) | 50 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-02](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/anthropic/models/claude-fable-5-1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/241a9864813e3d9c91f16923ec805333b3ea0543) · [Model TOML](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/models/anthropic/claude-fable-5-1.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.13192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 10 ÷ 1,000,000 = 0.08192` |
| Output | `1,000 × 50 ÷ 1,000,000 = 0.05` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `anthropic / claude-fable-5-1`, 100 original requests cost USD 13.192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 10.0056. That is USD 3.1864 less.

## A question to consider

For 110 calls to `anthropic / claude-fable-5-1` with 4,096 input tokens each and a budget of USD 13.192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
