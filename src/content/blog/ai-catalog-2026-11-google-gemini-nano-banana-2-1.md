---
title: "gemini-nano-banana-2.1 on google: the output rate record"
description: "The 2026-11-15 catalog entry for gemini-nano-banana-2.1 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.019788."
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-11-15 的 Models.dev 记录列出了 gemini-nano-banana-2.1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.019788 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-nano-banana-2.1` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 1.5 |
| output rate (USD per million tokens) | 30 | 7.5 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-nano-banana-2.1.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.019788**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| Output | `1,000 × 7.5 ÷ 1,000,000 = 0.0075` |

At the previous rates, the same request would cost USD 0.042288.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `google / gemini-nano-banana-2.1`, 100 original requests cost USD 1.9788. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.50084. That is USD 0.47796 less.

## A question to consider

For 110 calls to `google / gemini-nano-banana-2.1` with 4,096 input tokens each and a budget of USD 1.9788, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
