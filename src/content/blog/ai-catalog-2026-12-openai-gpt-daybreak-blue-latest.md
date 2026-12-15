---
title: "gpt-daybreak-blue-latest on openai: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for gpt-daybreak-blue-latest on openai using the 2026-12-01 Models.dev snapshot. Base text cost comes to about USD 0.07096. One exchange, two price tags. Give each a line on the receipt."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://github.com/anomalyco/models.dev/blob/a7b0dff3be15dc289b9a462bb7bd102b850193c7/providers/openai/models/gpt-daybreak-blue-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-12-01 的 Models.dev 给 openai 上的 gpt-daybreak-blue-latest 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.07096 美元。一问一答，两个价签，算钱得分两行。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-daybreak-blue-latest` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 4 | 5 |
| output rate (USD per million tokens) | 20 | 30 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-12-01](https://github.com/anomalyco/models.dev/blob/a7b0dff3be15dc289b9a462bb7bd102b850193c7/providers/openai/models/gpt-daybreak-blue-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a7b0dff3be15dc289b9a462bb7bd102b850193c7) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a7b0dff3be15dc289b9a462bb7bd102b850193c7/models/openai/gpt-5.6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.07096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| Output | `1,000 × 30 ÷ 1,000,000 = 0.03` |

At the previous rates, the same request would cost USD 0.052768.

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `openai / gpt-daybreak-blue-latest`, 100 original requests cost USD 7.096. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.5528. That is USD 1.5432 less.

## A question to consider

For 110 calls to `openai / gpt-daybreak-blue-latest` with 4,096 input tokens each and a budget of USD 7.096, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
