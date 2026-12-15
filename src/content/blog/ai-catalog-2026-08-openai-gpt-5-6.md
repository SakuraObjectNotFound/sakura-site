---
title: "gpt-5.6 on openai: the input rate record"
description: "One exchange, two price tags. Give each a line on the receipt. Price 8,192 input and 1,000 output tokens for gpt-5.6 on openai using the 2026-08-25 Models.dev snapshot. Base text cost comes to about USD 0.052768."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "一问一答，两个价签，算钱得分两行。2026-08-25 的 Models.dev 给 openai 上的 gpt-5.6 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.052768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.6` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 4 |
| output rate (USD per million tokens) | 30 | 20 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-08-25](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0b2318a699fb140b7e568228e05d3212c9f095dc) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/models/openai/gpt-5.6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 4 ÷ 1,000,000 = 0.032768` |
| Output | `1,000 × 20 ÷ 1,000,000 = 0.02` |

At the previous rates, the same request would cost USD 0.07096.

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `openai / gpt-5.6`, 100 original requests cost USD 5.2768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 4.00224. That is USD 1.27456 less.

## A question to consider

For 110 calls to `openai / gpt-5.6` with 4,096 input tokens each and a budget of USD 5.2768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
