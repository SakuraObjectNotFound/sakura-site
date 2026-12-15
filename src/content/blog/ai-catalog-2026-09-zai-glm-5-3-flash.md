---
title: "glm-5.3-flash on zai: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for glm-5.3-flash on zai using the 2026-09-19 Models.dev snapshot. Base text cost comes to about USD 0.0017288. Print a dated receipt for a sample conversation."
pubDate: 2026-09-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-19", "source": "https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-09-19 的 Models.dev 给 zai 上的 glm-5.3-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0017288 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5.3-flash` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.075 | 0.15 |
| output rate (USD per million tokens) | 0.25 | 0.5 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-09-19](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/models/zhipuai/glm-5.3-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0017288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.5 ÷ 1,000,000 = 0.0005` |

At the previous rates, the same request would cost USD 0.0008644.

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `zai / glm-5.3-flash`, 100 original requests cost USD 0.17288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.122584. That is USD 0.050296 less.

## A question to consider

For 110 calls to `zai / glm-5.3-flash` with 4,096 input tokens each and a budget of USD 0.17288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
