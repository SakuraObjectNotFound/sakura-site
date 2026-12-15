---
title: "glm-4.7-flashx on zai: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for glm-4.7-flashx on zai using the 2026-04-02 Models.dev snapshot. Base text cost comes to about USD 0.00097344. A long question and a short answer. Which side runs up the bill?"
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/zai/models/glm-4.7-flashx.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-04-02 的 Models.dev 给 zai 上的 glm-4.7-flashx 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00097344 美元。长问题、短回答，账单偏向哪一头？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-4.7-flashx` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.07 |
| output rate (USD per million tokens) | 0.4 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/zai/models/glm-4.7-flashx.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00097344**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.07 ÷ 1,000,000 = 0.00057344` |
| Output | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `zai / glm-4.7-flashx`, 100 original requests cost USD 0.097344. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0755392. That is USD 0.0218048 less.

## A question to consider

For 110 calls to `zai / glm-4.7-flashx` with 4,096 input tokens each and a budget of USD 0.097344, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
