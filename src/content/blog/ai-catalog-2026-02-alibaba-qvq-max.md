---
title: "qvq-max on alibaba: the output rate record"
description: "The 2026-02-17 catalog entry for qvq-max records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0146304."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 记录列出了 qvq-max 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0146304 美元。"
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
