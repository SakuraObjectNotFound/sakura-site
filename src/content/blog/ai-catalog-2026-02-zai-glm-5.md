---
title: "glm-5 on zai: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for glm-5 on zai using the 2026-02-17 Models.dev snapshot. Base text cost comes to about USD 0.011392. Print a dated receipt for a sample conversation."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 给 zai 上的 glm-5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.011392 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1 |
| output rate (USD per million tokens) | 3.2 |
| context limit (tokens) | 204800 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.011392**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1 ÷ 1,000,000 = 0.008192` |
| Output | `1,000 × 3.2 ÷ 1,000,000 = 0.0032` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `zai / glm-5`, 100 original requests cost USD 1.1392. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.80256. That is USD 0.33664 less.

## A question to consider

For 110 calls to `zai / glm-5` with 4,096 input tokens each and a budget of USD 1.1392, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
