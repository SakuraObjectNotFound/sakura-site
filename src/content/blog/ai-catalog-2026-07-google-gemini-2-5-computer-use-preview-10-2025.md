---
title: "gemini-2.5-computer-use-preview-10-2025 on google: the context limit record"
description: "A thousand tokens back. Put the question on the scales too. Price 8,192 input and 1,000 output tokens for gemini-2.5-computer-use-preview-10-2025 on google using the 2026-07-24 Models.dev snapshot. Base text cost comes to about USD 0.02024."
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://github.com/anomalyco/models.dev/blob/7dc6b8def46d42bbc5fa67932de245de4711d917/providers/google/models/gemini-2.5-computer-use-preview-10-2025.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "回答按千算，提问也要过秤。2026-07-24 的 Models.dev 给 google 上的 gemini-2.5-computer-use-preview-10-2025 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.02024 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-2.5-computer-use-preview-10-2025` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.25 | 1.25 |
| output rate (USD per million tokens) | 10 | 10 |
| context limit (tokens) | 128000 | 131072 |
| output limit (tokens) | 64000 | 65536 |

[Models.dev · 2026-07-24](https://github.com/anomalyco/models.dev/blob/7dc6b8def46d42bbc5fa67932de245de4711d917/providers/google/models/gemini-2.5-computer-use-preview-10-2025.toml) · [Git](https://github.com/anomalyco/models.dev/commit/7dc6b8def46d42bbc5fa67932de245de4711d917) · [Model TOML](https://github.com/anomalyco/models.dev/blob/7dc6b8def46d42bbc5fa67932de245de4711d917/models/google/gemini-2.5-computer-use-preview-10-2025.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.02024**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.25 ÷ 1,000,000 = 0.01024` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

At the previous rates, the same request would cost USD 0.02024.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `google / gemini-2.5-computer-use-preview-10-2025`, 100 original requests cost USD 2.024. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.6632. That is USD 0.3608 less.

## A question to consider

For 110 calls to `google / gemini-2.5-computer-use-preview-10-2025` with 4,096 input tokens each and a budget of USD 2.024, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
