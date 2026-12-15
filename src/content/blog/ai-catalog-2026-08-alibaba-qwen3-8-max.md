---
title: "qwen3.8-max on alibaba: the input rate record"
description: "At alibaba rates in Models.dev on 2026-08-04, qwen3.8-max costs about USD 0.022384 in base text fees for 8,192 tokens in and 1,000 out. The prompt is longer than the reply. Is it pricier too?"
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/providers/alibaba/models/qwen3.8-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-08-04 的 alibaba 记录，qwen3.8-max 输入 8,192、输出 1,000 个 token，基础文本费约 0.022384 美元。这份样例的输入比回答长，贵的也一定是它吗？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.8-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 6 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-08-04](https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/providers/alibaba/models/qwen3.8-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/models/alibaba/qwen3.8-max.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.022384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 6 ÷ 1,000,000 = 0.006` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `alibaba / qwen3.8-max`, 100 original requests cost USD 2.2384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.56112. That is USD 0.67728 less.

## A question to consider

For 110 calls to `alibaba / qwen3.8-max` with 4,096 input tokens each and a budget of USD 2.2384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
