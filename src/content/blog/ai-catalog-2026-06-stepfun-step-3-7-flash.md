---
title: "step-3.7-flash on stepfun: the input rate record"
description: "The model takes the question. The calculator takes the check. Price 8,192 input and 1,000 output tokens for step-3.7-flash on stepfun using the 2026-06-29 Models.dev snapshot. Base text cost comes to about USD 0.0027884."
pubDate: 2026-06-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-29", "source": "https://github.com/anomalyco/models.dev/blob/bf2166576d0f7c14f3ed5e7954d4f90fd902adeb/providers/stepfun/models/step-3.7-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "stepfun"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。2026-06-29 的 Models.dev 给 stepfun 上的 step-3.7-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0027884 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `step-3.7-flash` on stepfun. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.19 | 0.2 |
| output rate (USD per million tokens) | 1.13 | 1.15 |
| context limit (tokens) | 256000 | 256000 |
| output limit (tokens) | 256000 | 256000 |

[Models.dev · 2026-06-29](https://github.com/anomalyco/models.dev/blob/bf2166576d0f7c14f3ed5e7954d4f90fd902adeb/providers/stepfun/models/step-3.7-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/bf2166576d0f7c14f3ed5e7954d4f90fd902adeb) · [Model TOML](https://github.com/anomalyco/models.dev/blob/bf2166576d0f7c14f3ed5e7954d4f90fd902adeb/models/stepfun/step-3.7-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0027884**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.2 ÷ 1,000,000 = 0.0016384` |
| Output | `1,000 × 1.15 ÷ 1,000,000 = 0.00115` |

At the previous rates, the same request would cost USD 0.00268648.

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `stepfun / step-3.7-flash`, 100 original requests cost USD 0.27884. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.216612. That is USD 0.062228 less.

## A question to consider

For 110 calls to `stepfun / step-3.7-flash` with 4,096 input tokens each and a budget of USD 0.27884, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
