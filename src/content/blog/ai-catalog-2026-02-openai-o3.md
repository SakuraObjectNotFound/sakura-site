---
title: "o3 on openai: the output rate record"
description: "The menu quotes a million tokens. How much for one serving? At openai rates in Models.dev on 2026-02-17, o3 costs about USD 0.024384 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/openai/models/o3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "按百万标价，问一次究竟花多少？按 Models.dev 2026-02-17 的 openai 记录，o3 输入 8,192、输出 1,000 个 token，基础文本费约 0.024384 美元。"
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
