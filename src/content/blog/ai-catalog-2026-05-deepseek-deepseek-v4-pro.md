---
title: "deepseek-v4-pro on deepseek: the input rate record"
description: "The model takes the question. The calculator takes the check. At deepseek rates in Models.dev on 2026-05-25, deepseek-v4-pro costs about USD 0.00443352 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-05-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-25", "source": "https://github.com/anomalyco/models.dev/blob/ad654e71da156b98f9e683f889e02bc6e8b8b0b2/providers/deepseek/models/deepseek-v4-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。按 Models.dev 2026-05-25 的 deepseek 记录，deepseek-v4-pro 输入 8,192、输出 1,000 个 token，基础文本费约 0.00443352 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-pro` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.74 | 0.435 |
| output rate (USD per million tokens) | 3.48 | 0.87 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 384000 | 384000 |

[Models.dev · 2026-05-25](https://github.com/anomalyco/models.dev/blob/ad654e71da156b98f9e683f889e02bc6e8b8b0b2/providers/deepseek/models/deepseek-v4-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad654e71da156b98f9e683f889e02bc6e8b8b0b2)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00443352**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.435 ÷ 1,000,000 = 0.00356352` |
| Output | `1,000 × 0.87 ÷ 1,000,000 = 0.00087` |

At the previous rates, the same request would cost USD 0.01773408.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `deepseek / deepseek-v4-pro`, 100 original requests cost USD 0.443352. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2916936. That is USD 0.1516584 less.

## A question to consider

For 110 calls to `deepseek / deepseek-v4-pro` with 4,096 input tokens each and a budget of USD 0.443352, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
