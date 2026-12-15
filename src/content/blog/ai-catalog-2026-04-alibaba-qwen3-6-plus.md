---
title: "qwen3.6-plus on alibaba: the output rate record"
description: "How many guests live after the decimal point? Price 8,192 input and 1,000 output tokens for qwen3.6-plus on alibaba using the 2026-04-04 Models.dev snapshot. Base text cost comes to about USD 0.003911992."
pubDate: 2026-04-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-04", "source": "https://github.com/anomalyco/models.dev/blob/1eb0b8c8e17ffddd89f53b2a3e426777dc560542/providers/alibaba/models/qwen3.6-plus.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？2026-04-04 的 Models.dev 给 alibaba 上的 qwen3.6-plus 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.003911992 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.6-plus` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.276 |
| output rate (USD per million tokens) | 1.651 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-04-04](https://github.com/anomalyco/models.dev/blob/1eb0b8c8e17ffddd89f53b2a3e426777dc560542/providers/alibaba/models/qwen3.6-plus.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1eb0b8c8e17ffddd89f53b2a3e426777dc560542)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.003911992**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.276 ÷ 1,000,000 = 0.002260992` |
| Output | `1,000 × 1.651 ÷ 1,000,000 = 0.001651` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `alibaba / qwen3.6-plus`, 100 original requests cost USD 0.3911992. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.30596456. That is USD 0.08523464 less.

## A question to consider

For 110 calls to `alibaba / qwen3.6-plus` with 4,096 input tokens each and a budget of USD 0.3911992, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
