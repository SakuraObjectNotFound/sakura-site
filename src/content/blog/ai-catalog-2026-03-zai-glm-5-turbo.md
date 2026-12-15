---
title: "glm-5-turbo on zai: the output rate record"
description: "At zai rates in Models.dev on 2026-03-16, glm-5-turbo costs about USD 0.0138304 in base text fees for 8,192 tokens in and 1,000 out. The model takes the question. The calculator takes the check."
pubDate: 2026-03-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-16", "source": "https://github.com/anomalyco/models.dev/blob/54e04e288a39387c0012e86a3623174128de6a89/providers/zai/models/glm-5-turbo.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-03-16 的 zai 记录，glm-5-turbo 输入 8,192、输出 1,000 个 token，基础文本费约 0.0138304 美元。模型负责接话，这次请计算器负责接账单。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5-turbo` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.2 |
| output rate (USD per million tokens) | 4 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-03-16](https://github.com/anomalyco/models.dev/blob/54e04e288a39387c0012e86a3623174128de6a89/providers/zai/models/glm-5-turbo.toml) · [Git](https://github.com/anomalyco/models.dev/commit/54e04e288a39387c0012e86a3623174128de6a89)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0138304**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.2 ÷ 1,000,000 = 0.0098304` |
| Output | `1,000 × 4 ÷ 1,000,000 = 0.004` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `zai / glm-5-turbo`, 100 original requests cost USD 1.38304. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.980672. That is USD 0.402368 less.

## A question to consider

For 110 calls to `zai / glm-5-turbo` with 4,096 input tokens each and a budget of USD 1.38304, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
