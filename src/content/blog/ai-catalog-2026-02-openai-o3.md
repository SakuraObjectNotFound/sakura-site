---
title: "o3 on openai: the output rate record"
description: "The 2026-02-17 catalog entry for o3 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.024384."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/o3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 记录列出了 o3 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.024384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `o3` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 8 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 100000 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/o3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.024384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 8 ÷ 1,000,000 = 0.008` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `openai / o3`, 100 original requests cost USD 2.4384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.78112. That is USD 0.65728 less.

## A question to consider

For 110 calls to `openai / o3` with 4,096 input tokens each and a budget of USD 2.4384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
