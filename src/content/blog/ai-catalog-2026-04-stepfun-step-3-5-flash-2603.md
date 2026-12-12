---
title: "step-3.5-flash-2603 on stepfun: the input rate record"
description: "The 2026-04-07 catalog entry for step-3.5-flash-2603 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0011192."
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://github.com/anomalyco/models.dev/blob/5b37d05f829e13d96d36c008491e96caba9609c8/providers/stepfun/models/step-3.5-flash-2603.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "stepfun"]
featured: false
draft: false
summaryZh: "2026-04-07 的 Models.dev 记录列出了 step-3.5-flash-2603 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0011192 美元。"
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

Another 1,000 tokens of output add USD 0.0003 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.011192. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
