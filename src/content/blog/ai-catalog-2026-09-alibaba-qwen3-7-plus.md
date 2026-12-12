---
title: "qwen3.7-plus on alibaba: the input rate record"
description: "The 2026-09-28 catalog entry for qwen3.7-plus records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0048768."
pubDate: 2026-09-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-28", "source": "https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.7-plus.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-09-28 的 Models.dev 记录列出了 qwen3.7-plus 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0048768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.7-plus` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.4 |
| output rate (USD per million tokens) | 3 | 1.6 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-09-28](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.7-plus.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5bb82699001d63ffd26e09b9a40dcea764131a4b)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0048768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 1.6 ÷ 1,000,000 = 0.0016` |

At the previous rates, the same request would cost USD 0.007096.

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `alibaba / qwen3.7-plus`, 100 original requests cost USD 0.48768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.356224. That is USD 0.131456 less.

## A question to consider

For 110 calls to `alibaba / qwen3.7-plus` with 4,096 input tokens each and a budget of USD 0.48768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
