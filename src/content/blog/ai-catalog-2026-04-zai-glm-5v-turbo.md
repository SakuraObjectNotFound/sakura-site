---
title: "glm-5v-turbo on zai: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for glm-5v-turbo on zai using the 2026-04-02 Models.dev snapshot. Base text cost comes to about USD 0.0138304. Print a dated receipt for a sample conversation."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/zai/models/glm-5v-turbo.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-04-02 的 Models.dev 给 zai 上的 glm-5v-turbo 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0138304 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5v-turbo` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.2 |
| output rate (USD per million tokens) | 4 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/zai/models/glm-5v-turbo.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0138304**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.2 ÷ 1,000,000 = 0.0098304` |
| Output | `1,000 × 4 ÷ 1,000,000 = 0.004` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `zai / glm-5v-turbo`, 100 original requests cost USD 1.38304. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.980672. That is USD 0.402368 less.

## A question to consider

For 110 calls to `zai / glm-5v-turbo` with 4,096 input tokens each and a budget of USD 1.38304, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
