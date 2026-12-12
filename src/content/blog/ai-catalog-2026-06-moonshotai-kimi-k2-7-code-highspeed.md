---
title: "kimi-k2.7-code-highspeed on moonshotai: the output rate record"
description: "The 2026-06-16 catalog entry for kimi-k2.7-code-highspeed records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0235648."
pubDate: 2026-06-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-16", "source": "https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/providers/moonshotai/models/kimi-k2.7-code-highspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
summaryZh: "2026-06-16 的 Models.dev 记录列出了 kimi-k2.7-code-highspeed 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0235648 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `kimi-k2.7-code-highspeed` on moonshotai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.9 |
| output rate (USD per million tokens) | 8 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-16](https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/providers/moonshotai/models/kimi-k2.7-code-highspeed.toml) · [Git](https://github.com/anomalyco/models.dev/commit/abb6c053f42506317d33a5e670fbbd80061716a2) · [Model TOML](https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/models/moonshotai/kimi-k2.7-code.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0235648**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.9 ÷ 1,000,000 = 0.0155648` |
| Output | `1,000 × 8 ÷ 1,000,000 = 0.008` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `moonshotai / kimi-k2.7-code-highspeed`, 100 original requests cost USD 2.35648. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.736064. That is USD 0.620416 less.

## A question to consider

For 110 calls to `moonshotai / kimi-k2.7-code-highspeed` with 4,096 input tokens each and a budget of USD 2.35648, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
