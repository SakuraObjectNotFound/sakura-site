---
title: "kimi-k3.1-pro on alibaba: the input rate record"
description: "The 2026-12-08 catalog entry for kimi-k3.1-pro records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.024659704."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/providers/alibaba/models/kimi-k3.1-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-12-08 的 Models.dev 记录列出了 kimi-k3.1-pro 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.024659704 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `kimi-k3.1-pro` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2 | 1.837 |
| output rate (USD per million tokens) | 10 | 9.611 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 1048576 | 1048576 |

[Models.dev · 2026-12-08](https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/providers/alibaba/models/kimi-k3.1-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e5af8ef3cf145255caa1af10db44fc5cf8215f96) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/models/moonshotai/kimi-k3.1-pro.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.024659704**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.837 ÷ 1,000,000 = 0.015048704` |
| Output | `1,000 × 9.611 ÷ 1,000,000 = 0.009611` |

At the previous rates, the same request would cost USD 0.026384.

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `alibaba / kimi-k3.1-pro`, 100 original requests cost USD 2.4659704. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.88488872. That is USD 0.58108168 less.

## A question to consider

For 110 calls to `alibaba / kimi-k3.1-pro` with 4,096 input tokens each and a budget of USD 2.4659704, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
