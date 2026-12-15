---
title: "sonar-pro on perplexity: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for sonar-pro on perplexity using the 2026-02-17 Models.dev snapshot. Base text cost comes to about USD 0.039576. Line up the zeroes to price a single call."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/perplexity/models/sonar-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "perplexity"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 给 perplexity 上的 sonar-pro 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.039576 美元。把长串的零排整齐，就知道一次调用值多少。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `sonar-pro` on perplexity. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 3 |
| output rate (USD per million tokens) | 15 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/perplexity/models/sonar-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `perplexity / sonar-pro`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `perplexity / sonar-pro` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
