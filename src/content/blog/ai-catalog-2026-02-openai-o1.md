---
title: "o1 on openai: the output rate record"
description: "Line up the zeroes to price a single call. At openai rates in Models.dev on 2026-02-17, o1 costs about USD 0.18288 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/o1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-02-17 的 openai 记录，o1 输入 8,192、输出 1,000 个 token，基础文本费约 0.18288 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `o1` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 15 |
| output rate (USD per million tokens) | 60 |
| context limit (tokens) | 200000 |
| output limit (tokens) | 100000 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/o1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.18288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 15 ÷ 1,000,000 = 0.12288` |
| Output | `1,000 × 60 ÷ 1,000,000 = 0.06` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `openai / o1`, 100 original requests cost USD 18.288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 13.3584. That is USD 4.9296 less.

## A question to consider

For 110 calls to `openai / o1` with 4,096 input tokens each and a budget of USD 18.288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
