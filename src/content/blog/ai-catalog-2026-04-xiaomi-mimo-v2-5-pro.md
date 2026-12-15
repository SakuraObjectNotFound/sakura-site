---
title: "mimo-v2.5-pro on xiaomi: the input rate record"
description: "How many guests live after the decimal point? At xiaomi rates in Models.dev on 2026-04-26, mimo-v2.5-pro costs about USD 0.011192 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://github.com/anomalyco/models.dev/blob/83d15fd756452b5e95b8bd03224eaa574c45f627/providers/xiaomi/models/mimo-v2.5-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xiaomi"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？按 Models.dev 2026-04-26 的 xiaomi 记录，mimo-v2.5-pro 输入 8,192、输出 1,000 个 token，基础文本费约 0.011192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mimo-v2.5-pro` on xiaomi. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1 |
| output rate (USD per million tokens) | 3 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-04-26](https://github.com/anomalyco/models.dev/blob/83d15fd756452b5e95b8bd03224eaa574c45f627/providers/xiaomi/models/mimo-v2.5-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/83d15fd756452b5e95b8bd03224eaa574c45f627)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.011192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1 ÷ 1,000,000 = 0.008192` |
| Output | `1,000 × 3 ÷ 1,000,000 = 0.003` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `xiaomi / mimo-v2.5-pro`, 100 original requests cost USD 1.1192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.78056. That is USD 0.33864 less.

## A question to consider

For 110 calls to `xiaomi / mimo-v2.5-pro` with 4,096 input tokens each and a budget of USD 1.1192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
