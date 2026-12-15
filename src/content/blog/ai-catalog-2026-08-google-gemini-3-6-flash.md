---
title: "gemini-3.6-flash on google: the input rate record"
description: "A good reason to dig up an old receipt. Rates have dates. Price 8,192 input and 1,000 output tokens for gemini-3.6-flash on google using the 2026-08-21 Models.dev snapshot. Base text cost comes to about USD 0.009894."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/providers/google/models/gemini-3.6-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "这次翻旧账有个好理由，费率得看日期。2026-08-21 的 Models.dev 给 google 上的 gemini-3.6-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.009894 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3.6-flash` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 0.75 |
| output rate (USD per million tokens) | 7.5 | 3.75 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-08-21](https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/providers/google/models/gemini-3.6-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/501c0d8797561e9a048c93b3fb1bf67a57e3fe89) · [Model TOML](https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/models/google/gemini-3.6-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.009894**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.75 ÷ 1,000,000 = 0.006144` |
| Output | `1,000 × 3.75 ÷ 1,000,000 = 0.00375` |

At the previous rates, the same request would cost USD 0.019788.

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `google / gemini-3.6-flash`, 100 original requests cost USD 0.9894. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.75042. That is USD 0.23898 less.

## A question to consider

For 110 calls to `google / gemini-3.6-flash` with 4,096 input tokens each and a budget of USD 0.9894, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
