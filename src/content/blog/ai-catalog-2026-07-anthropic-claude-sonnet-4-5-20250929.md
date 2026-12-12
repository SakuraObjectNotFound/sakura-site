---
title: "claude-sonnet-4-5-20250929 on anthropic: the context limit record"
description: "The 2026-07-05 catalog entry for claude-sonnet-4-5-20250929 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.039576."
pubDate: 2026-07-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-05", "source": "https://github.com/anomalyco/models.dev/blob/6e75c294805d211b0a82216374bb3d3bf275d942/providers/anthropic/models/claude-sonnet-4-5-20250929.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "2026-07-05 的 Models.dev 记录列出了 claude-sonnet-4-5-20250929 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.039576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-sonnet-4-5-20250929` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 3 | 3 |
| output rate (USD per million tokens) | 15 | 15 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 64000 | 64000 |

[Models.dev · 2026-07-05](https://github.com/anomalyco/models.dev/blob/6e75c294805d211b0a82216374bb3d3bf275d942/providers/anthropic/models/claude-sonnet-4-5-20250929.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6e75c294805d211b0a82216374bb3d3bf275d942)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

At the previous rates, the same request would cost USD 0.039576.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `anthropic / claude-sonnet-4-5-20250929`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `anthropic / claude-sonnet-4-5-20250929` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
