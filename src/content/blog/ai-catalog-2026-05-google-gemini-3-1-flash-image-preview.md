---
title: "gemini-3.1-flash-image-preview on google: the context limit record"
description: "The 2026-05-20 catalog entry for gemini-3.1-flash-image-preview records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.064096."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-05-20 的 Models.dev 记录列出了 gemini-3.1-flash-image-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.064096 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3.1-flash-image-preview` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.5 |
| output rate (USD per million tokens) | 60 | 60 |
| context limit (tokens) | 131072 | 65536 |
| output limit (tokens) | 32768 | 65536 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/02e452c2e892ddf631393d9d1afa7da0711968ac)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.064096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| Output | `1,000 × 60 ÷ 1,000,000 = 0.06` |

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

At the previous rates, the same request would cost USD 0.064096.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would test the revised context limit of 65536 and keep the previous boundary of 131072 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
