---
title: "glm-4.6 on zai: the output rate record"
description: "At zai rates in Models.dev on 2026-02-17, glm-4.6 costs about USD 0.0071152 in base text fees for 8,192 tokens in and 1,000 out. Line up the zeroes to price a single call."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-4.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-02-17 的 zai 记录，glm-4.6 输入 8,192、输出 1,000 个 token，基础文本费约 0.0071152 美元。把长串的零排整齐，就知道一次调用值多少。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-4.6` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.6 |
| output rate (USD per million tokens) | 2.2 |
| context limit (tokens) | 204800 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-4.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0071152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| Output | `1,000 × 2.2 ÷ 1,000,000 = 0.0022` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `zai / glm-4.6`, 100 original requests cost USD 0.71152. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.512336. That is USD 0.199184 less.

## A question to consider

For 110 calls to `zai / glm-4.6` with 4,096 input tokens each and a budget of USD 0.71152, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
