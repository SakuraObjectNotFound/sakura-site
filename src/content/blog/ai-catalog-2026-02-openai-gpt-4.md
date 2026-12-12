---
title: "gpt-4 on openai: the input rate record"
description: "The 2026-02-17 catalog entry for gpt-4 records text rates and token limits. At 1,365 input and 1,000 output tokens, the base text charge works out to USD 0.10095."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/gpt-4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-02-17 的 Models.dev 记录列出了 gpt-4 的文本费率和长度上限。按 1,365 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.10095 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-4` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 30 |
| output rate (USD per million tokens) | 60 |
| context limit (tokens) | 8192 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/gpt-4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 1,365 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.10095**.

| Text charge | Calculation in USD |
|---|---|
| Input | `1,365 × 30 ÷ 1,000,000 = 0.04095` |
| Output | `1,000 × 60 ÷ 1,000,000 = 0.06` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `openai / gpt-4`, 100 original requests cost USD 10.095. With 682 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 8.8506. That is USD 1.2444 less.

## A question to consider

For 110 calls to `openai / gpt-4` with 682 input tokens each and a budget of USD 10.095, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
