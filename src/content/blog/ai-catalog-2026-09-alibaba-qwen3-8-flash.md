---
title: "qwen3.8-flash on alibaba: the output rate record"
description: "The 2026-09-02 catalog entry for qwen3.8-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0016988."
pubDate: 2026-09-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-02", "source": "https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/alibaba/models/qwen3.8-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-09-02 的 Models.dev 记录列出了 qwen3.8-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0016988 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.8-flash` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.15 |
| output rate (USD per million tokens) | 0.47 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-09-02](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/alibaba/models/qwen3.8-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/241a9864813e3d9c91f16923ec805333b3ea0543) · [Model TOML](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/models/alibaba/qwen3.8-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0016988**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.47 ÷ 1,000,000 = 0.00047` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `alibaba / qwen3.8-flash`, 100 original requests cost USD 0.16988. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.119284. That is USD 0.050596 less.

## A question to consider

For 110 calls to `alibaba / qwen3.8-flash` with 4,096 input tokens each and a budget of USD 0.16988, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
