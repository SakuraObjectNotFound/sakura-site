---
title: "qwen3.5-flash on alibaba: the output rate record"
description: "How many guests live after the decimal point? At alibaba rates in Models.dev on 2026-09-28, qwen3.5-flash costs about USD 0.0012192 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-09-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-28", "source": "https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.5-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？按 Models.dev 2026-09-28 的 alibaba 记录，qwen3.5-flash 输入 8,192、输出 1,000 个 token，基础文本费约 0.0012192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.5-flash` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.4 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-09-28](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.5-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5bb82699001d63ffd26e09b9a40dcea764131a4b) · [Model TOML](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/models/alibaba/qwen3.5-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0012192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `alibaba / qwen3.5-flash`, 100 original requests cost USD 0.12192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.089056. That is USD 0.032864 less.

## A question to consider

For 110 calls to `alibaba / qwen3.5-flash` with 4,096 input tokens each and a budget of USD 0.12192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
