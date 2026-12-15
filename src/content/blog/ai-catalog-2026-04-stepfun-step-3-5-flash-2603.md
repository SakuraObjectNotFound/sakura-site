---
title: "step-3.5-flash-2603 on stepfun: the input rate record"
description: "Wrote a novella for a prompt? Let the calculator read it first. Price 8,192 input and 1,000 output tokens for step-3.5-flash-2603 on stepfun using the 2026-04-07 Models.dev snapshot. Base text cost comes to about USD 0.0011192."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://github.com/anomalyco/models.dev/blob/5b37d05f829e13d96d36c008491e96caba9609c8/providers/stepfun/models/step-3.5-flash-2603.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "stepfun"]
featured: false
draft: false
summaryZh: "提示词写成小论文，先让计算器读一遍。2026-04-07 的 Models.dev 给 stepfun 上的 step-3.5-flash-2603 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0011192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `step-3.5-flash-2603` on stepfun. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.3 |
| context limit (tokens) | 256000 |
| output limit (tokens) | 256000 |

[Models.dev · 2026-04-07](https://github.com/anomalyco/models.dev/blob/5b37d05f829e13d96d36c008491e96caba9609c8/providers/stepfun/models/step-3.5-flash-2603.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5b37d05f829e13d96d36c008491e96caba9609c8)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0011192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `stepfun / step-3.5-flash-2603`, 100 original requests cost USD 0.11192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.078056. That is USD 0.033864 less.

## A question to consider

For 110 calls to `stepfun / step-3.5-flash-2603` with 4,096 input tokens each and a budget of USD 0.11192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
