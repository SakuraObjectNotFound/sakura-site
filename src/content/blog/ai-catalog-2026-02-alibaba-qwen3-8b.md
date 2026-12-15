---
title: "qwen3-8b on alibaba: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for qwen3-8b on alibaba using the 2026-02-17 Models.dev snapshot. Base text cost comes to about USD 0.00217456. A long question and a short answer. Which side runs up the bill?"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qwen3-8b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 给 alibaba 上的 qwen3-8b 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00217456 美元。长问题、短回答，账单偏向哪一头？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3-8b` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.18 |
| output rate (USD per million tokens) | 0.7 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qwen3-8b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00217456**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.18 ÷ 1,000,000 = 0.00147456` |
| Output | `1,000 × 0.7 ÷ 1,000,000 = 0.0007` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `alibaba / qwen3-8b`, 100 original requests cost USD 0.217456. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.1581008. That is USD 0.0593552 less.

## A question to consider

For 110 calls to `alibaba / qwen3-8b` with 4,096 input tokens each and a budget of USD 0.217456, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
