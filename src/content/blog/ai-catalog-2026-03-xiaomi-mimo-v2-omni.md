---
title: "mimo-v2-omni on xiaomi: the output rate record"
description: "The 2026-03-19 catalog entry for mimo-v2-omni records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0052768."
pubDate: 2026-03-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-19", "source": "https://github.com/anomalyco/models.dev/blob/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed/providers/xiaomi/models/mimo-v2-omni.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xiaomi"]
featured: false
draft: false
summaryZh: "2026-03-19 的 Models.dev 记录列出了 mimo-v2-omni 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0052768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mimo-v2-omni` on xiaomi. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.4 |
| output rate (USD per million tokens) | 2 |
| context limit (tokens) | 256000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-03-19](https://github.com/anomalyco/models.dev/blob/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed/providers/xiaomi/models/mimo-v2-omni.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6d7719a62ae3a6ccd850df9278cb3dd8cbf563ed)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 2 ÷ 1,000,000 = 0.002` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `xiaomi / mimo-v2-omni`, 100 original requests cost USD 0.52768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.400224. That is USD 0.127456 less.

## A question to consider

For 110 calls to `xiaomi / mimo-v2-omni` with 4,096 input tokens each and a budget of USD 0.52768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
