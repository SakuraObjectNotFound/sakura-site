---
title: "Qwen/Qwen3.5-35B-A3B on siliconflow: the output rate record"
description: "The 2026-06-27 catalog entry for Qwen/Qwen3.5-35B-A3B records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00376608."
pubDate: 2026-06-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-27", "source": "https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-35B-A3B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "2026-06-27 的 Models.dev 记录列出了 Qwen/Qwen3.5-35B-A3B 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00376608 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen3.5-35B-A3B` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.24 |
| output rate (USD per million tokens) | 1.8 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-27](https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-35B-A3B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba) · [Model TOML](https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/models/alibaba/qwen3.5-35b-a3b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00376608**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.24 ÷ 1,000,000 = 0.00196608` |
| Output | `1,000 × 1.8 ÷ 1,000,000 = 0.0018` |

[This month in AI](/ai/month/2026-06/)

## Reflections

Another 1,000 tokens of output add USD 0.0018 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.0376608. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
