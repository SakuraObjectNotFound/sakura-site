---
title: "claude-fable-5-1 on anthropic: the output rate record"
description: "The 2026-09-02 catalog entry for claude-fable-5-1 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.13192."
pubDate: 2026-09-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-02", "source": "https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/anthropic/models/claude-fable-5-1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "2026-09-02 的 Models.dev 记录列出了 claude-fable-5-1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.13192 美元。"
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
