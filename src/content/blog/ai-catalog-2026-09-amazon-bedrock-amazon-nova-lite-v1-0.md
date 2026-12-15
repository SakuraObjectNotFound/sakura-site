---
title: "amazon.nova-lite-v1:0 on amazon-bedrock: the output limit record"
description: "At amazon-bedrock rates in Models.dev on 2026-09-11, amazon.nova-lite-v1:0 costs about USD 0.00073152 in base text fees for 8,192 tokens in and 1,000 out. A long question and a short answer. Which side runs up the bill?"
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-09-11 的 amazon-bedrock 记录，amazon.nova-lite-v1:0 输入 8,192、输出 1,000 个 token，基础文本费约 0.00073152 美元。长问题、短回答，账单偏向哪一头？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `amazon.nova-lite-v1:0` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.06 | 0.06 |
| output rate (USD per million tokens) | 0.24 | 0.24 |
| context limit (tokens) | 300000 | 300000 |
| output limit (tokens) | 8192 | 10000 |

[Models.dev · 2026-09-11](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/models/amazon/nova-lite.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00073152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.06 ÷ 1,000,000 = 0.00049152` |
| Output | `1,000 × 0.24 ÷ 1,000,000 = 0.00024` |

At the previous rates, the same request would cost USD 0.00073152.

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `amazon-bedrock / amazon.nova-lite-v1:0`, 100 original requests cost USD 0.073152. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0534336. That is USD 0.0197184 less.

## A question to consider

For 110 calls to `amazon-bedrock / amazon.nova-lite-v1:0` with 4,096 input tokens each and a budget of USD 0.073152, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
