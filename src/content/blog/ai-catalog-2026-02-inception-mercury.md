---
title: "mercury on inception: the output rate record"
description: "A thousand tokens back. Put the question on the scales too. At inception rates in Models.dev on 2026-02-17, mercury costs about USD 0.003048 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/inception/models/mercury.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "inception"]
featured: false
draft: false
summaryZh: "回答按千算，提问也要过秤。按 Models.dev 2026-02-17 的 inception 记录，mercury 输入 8,192、输出 1,000 个 token，基础文本费约 0.003048 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mercury` on inception. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.25 |
| output rate (USD per million tokens) | 1 |
| context limit (tokens) | 128000 |
| output limit (tokens) | 16384 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/inception/models/mercury.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.003048**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 1 ÷ 1,000,000 = 0.001` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `inception / mercury`, 100 original requests cost USD 0.3048. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.22264. That is USD 0.08216 less.

## A question to consider

For 110 calls to `inception / mercury` with 4,096 input tokens each and a budget of USD 0.3048, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
