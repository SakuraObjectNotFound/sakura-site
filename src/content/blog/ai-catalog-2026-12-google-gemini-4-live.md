---
title: "gemini-4-live on google: the output rate record"
description: "The 2026-12-03 catalog entry for gemini-4-live records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.010644."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-12-03 的 Models.dev 记录列出了 gemini-4-live 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.010644 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-4-live` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.75 |
| output rate (USD per million tokens) | 4.5 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a52a4d07ed9fe7a72a170575bc80230147982ae4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/models/google/gemini-4-live.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.010644**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.75 ÷ 1,000,000 = 0.006144` |
| Output | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `google / gemini-4-live`, 100 original requests cost USD 1.0644. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.83292. That is USD 0.23148 less.

## A question to consider

For 110 calls to `google / gemini-4-live` with 4,096 input tokens each and a budget of USD 1.0644, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
