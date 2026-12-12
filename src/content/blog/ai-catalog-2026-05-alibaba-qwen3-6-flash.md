---
title: "qwen3.6-flash on alibaba: the output rate record"
description: "The 2026-05-22 catalog entry for qwen3.6-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.002661."
pubDate: 2026-05-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-22", "source": "https://github.com/anomalyco/models.dev/blob/cfbbb55c4d83ec4dd2c298655f2d5cb9ecf022dd/providers/alibaba/models/qwen3.6-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-05-22 的 Models.dev 记录列出了 qwen3.6-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.002661 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.6-flash` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1875 |
| output rate (USD per million tokens) | 1.125 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-05-22](https://github.com/anomalyco/models.dev/blob/cfbbb55c4d83ec4dd2c298655f2d5cb9ecf022dd/providers/alibaba/models/qwen3.6-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/cfbbb55c4d83ec4dd2c298655f2d5cb9ecf022dd)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.002661**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1875 ÷ 1,000,000 = 0.001536` |
| Output | `1,000 × 1.125 ÷ 1,000,000 = 0.001125` |

[This month in AI](/ai/month/2026-05/)

## Reflections

Another 1,000 tokens of output add USD 0.001125 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.02661. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
