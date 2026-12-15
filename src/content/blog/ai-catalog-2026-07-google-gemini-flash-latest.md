---
title: "gemini-flash-latest on google: the input rate record"
description: "How many guests live after the decimal point? At google rates in Models.dev on 2026-07-15, gemini-flash-latest costs about USD 0.021288 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-07-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-15", "source": "https://github.com/anomalyco/models.dev/blob/2953fed88b788fe3ba30575beae9f74088aaf508/providers/google/models/gemini-flash-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？按 Models.dev 2026-07-15 的 google 记录，gemini-flash-latest 输入 8,192、输出 1,000 个 token，基础文本费约 0.021288 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-flash-latest` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.3 | 1.5 |
| output rate (USD per million tokens) | 2.5 | 9 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-07-15](https://github.com/anomalyco/models.dev/blob/2953fed88b788fe3ba30575beae9f74088aaf508/providers/google/models/gemini-flash-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/2953fed88b788fe3ba30575beae9f74088aaf508)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.021288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| Output | `1,000 × 9 ÷ 1,000,000 = 0.009` |

At the previous rates, the same request would cost USD 0.0049576.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `google / gemini-flash-latest`, 100 original requests cost USD 2.1288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.66584. That is USD 0.46296 less.

## A question to consider

For 110 calls to `google / gemini-flash-latest` with 4,096 input tokens each and a budget of USD 2.1288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
