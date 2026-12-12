---
title: "glm-4.6 on zai: the output rate record"
description: "The 2026-02-17 catalog entry for glm-4.6 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0071152."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-4.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 记录列出了 glm-4.6 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0071152 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `glm-4.6` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.6 |
| output rate (USD per million tokens) | 2.2 |
| context limit (tokens) | 204800 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/zai/models/glm-4.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0071152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| Output | `1,000 × 2.2 ÷ 1,000,000 = 0.0022` |

[This month in AI](/ai/month/2026-02/)

## Reflections

Another 1,000 tokens of output add USD 0.0022 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.071152. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
