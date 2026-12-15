---
title: "glm-5.3-flashx on zai: the output rate record"
description: "The model takes the question. The calculator takes the check. At zai rates in Models.dev on 2026-09-19, glm-5.3-flashx costs about USD 0.00428104 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-09-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-19", "source": "https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flashx.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。按 Models.dev 2026-09-19 的 zai 记录，glm-5.3-flashx 输入 8,192、输出 1,000 个 token，基础文本费约 0.00428104 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-5.3-flashx` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.37 |
| output rate (USD per million tokens) | 1.25 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-09-19](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flashx.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/models/zhipuai/glm-5.3-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00428104**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.37 ÷ 1,000,000 = 0.00303104` |
| Output | `1,000 × 1.25 ÷ 1,000,000 = 0.00125` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `zai / glm-5.3-flashx`, 100 original requests cost USD 0.428104. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.3042072. That is USD 0.1238968 less.

## A question to consider

For 110 calls to `zai / glm-5.3-flashx` with 4,096 input tokens each and a budget of USD 0.428104, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
