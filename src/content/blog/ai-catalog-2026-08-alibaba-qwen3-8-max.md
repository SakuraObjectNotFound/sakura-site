---
title: "qwen3.8-max on alibaba: the input rate record"
description: "The 2026-08-04 catalog entry for qwen3.8-max records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.022384."
pubDate: 2026-08-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-04", "source": "https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/providers/alibaba/models/qwen3.8-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-08-04 的 Models.dev 记录列出了 qwen3.8-max 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.022384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.8-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 6 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-08-04](https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/providers/alibaba/models/qwen3.8-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b9f3acd5bf56fcba5beb74786f55f03b3fa365ee/models/alibaba/qwen3.8-max.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.022384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 6 ÷ 1,000,000 = 0.006` |

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.006 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.22384. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
