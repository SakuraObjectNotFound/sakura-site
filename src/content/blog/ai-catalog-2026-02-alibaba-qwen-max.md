---
title: "qwen-max on alibaba: the output rate record"
description: "A good reason to dig up an old receipt. Rates have dates. Price 5,461 input and 1,000 output tokens for qwen-max on alibaba using the 2026-02-17 Models.dev snapshot. Base text cost comes to about USD 0.0151376."
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qwen-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "这次翻旧账有个好理由，费率得看日期。2026-02-17 的 Models.dev 给 alibaba 上的 qwen-max 记了价。拿 5,461 个输入和 1,000 个输出 token 试算，基础文本费约 0.0151376 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.6 |
| output rate (USD per million tokens) | 6.4 |
| context limit (tokens) | 32768 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qwen-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## Cost of a single request

For 5,461 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0151376**.

| Text charge | Calculation in USD |
|---|---|
| Input | `5,461 × 1.6 ÷ 1,000,000 = 0.0087376` |
| Output | `1,000 × 6.4 ÷ 1,000,000 = 0.0064` |

[This month in AI](/ai/month/2026-02/)

## Reflections

At the recorded rates for `alibaba / qwen-max`, 100 original requests cost USD 1.51376. With 2,730 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.18448. That is USD 0.32928 less.

## A question to consider

For 110 calls to `alibaba / qwen-max` with 2,730 input tokens each and a budget of USD 1.51376, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
