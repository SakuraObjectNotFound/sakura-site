---
title: "qvq-max on alibaba: the output rate record"
description: "The prompt is longer than the reply. Is it pricier too? At alibaba rates in Models.dev on 2026-02-17, qvq-max costs about USD 0.0146304 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "这份样例的输入比回答长，贵的也一定是它吗？按 Models.dev 2026-02-17 的 alibaba 记录，qvq-max 输入 8,192、输出 1,000 个 token，基础文本费约 0.0146304 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qvq-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.2 |
| output rate (USD per million tokens) | 4.8 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0146304**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.2 ÷ 1,000,000 = 0.0098304` |
| Output | `1,000 × 4.8 ÷ 1,000,000 = 0.0048` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `alibaba / qvq-max`, 100 original requests cost USD 1.46304. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.068672. That is USD 0.394368 less.

## A question to consider

For 110 calls to `alibaba / qvq-max` with 4,096 input tokens each and a budget of USD 1.46304, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
