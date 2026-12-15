---
title: "kimi-k3.1-pro on alibaba: the input rate record"
description: "At alibaba rates in Models.dev on 2026-12-08, kimi-k3.1-pro costs about USD 0.024659704 in base text fees for 8,192 tokens in and 1,000 out. Which line on the bill grows when you ask for more detail?"
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/providers/alibaba/models/kimi-k3.1-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-12-08 的 alibaba 记录，kimi-k3.1-pro 输入 8,192、输出 1,000 个 token，基础文本费约 0.024659704 美元。一句“再详细点”，会让账单的哪一栏长高？"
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
