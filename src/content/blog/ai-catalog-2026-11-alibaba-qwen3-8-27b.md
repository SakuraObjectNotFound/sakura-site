---
title: "qwen3.8-27b on alibaba: the context limit record"
description: "A long question and a short answer. Which side runs up the bill? Price 8,192 input and 1,000 output tokens for qwen3.8-27b on alibaba using the 2026-11-24 Models.dev snapshot. Base text cost comes to about USD 0.007096."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "长问题、短回答，账单偏向哪一头？2026-11-24 的 Models.dev 给 alibaba 上的 qwen3.8-27b 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.007096 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.8-27b` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.5 |
| output rate (USD per million tokens) | 3 | 3 |
| context limit (tokens) | 262144 | 1000000 |
| output limit (tokens) | 32768 | 131072 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6e08b664cab89d450bd86636b1de46b1632df8a0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/models/alibaba/qwen3.8-27b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.007096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| Output | `1,000 × 3 ÷ 1,000,000 = 0.003` |

At the previous rates, the same request would cost USD 0.007096.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `alibaba / qwen3.8-27b`, 100 original requests cost USD 0.7096. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.55528. That is USD 0.15432 less.

## A question to consider

For 110 calls to `alibaba / qwen3.8-27b` with 4,096 input tokens each and a budget of USD 0.7096, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
