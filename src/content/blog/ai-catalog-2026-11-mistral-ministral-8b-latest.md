---
title: "ministral-8b-latest on mistral: the output limit record"
description: "The 2026-11-23 catalog entry for ministral-8b-latest records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0013788."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-8b-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-11-23 的 Models.dev 记录列出了 ministral-8b-latest 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0013788 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `ministral-8b-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.15 | 0.15 |
| output rate (USD per million tokens) | 0.15 | 0.15 |
| context limit (tokens) | 262144 | 262144 |
| output limit (tokens) | 128000 | 262144 |

[Models.dev · 2026-11-23](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-8b-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a6dee4f194b473a5c22fc446827eba899604d807) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/models/mistral/ministral-3-8b-instruct-2512.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0013788**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

At the previous rates, the same request would cost USD 0.0013788.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `mistral / ministral-8b-latest`, 100 original requests cost USD 0.13788. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.084084. That is USD 0.053796 less.

## A question to consider

For 110 calls to `mistral / ministral-8b-latest` with 4,096 input tokens each and a budget of USD 0.13788, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
