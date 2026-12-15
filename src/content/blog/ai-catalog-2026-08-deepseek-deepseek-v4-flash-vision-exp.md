---
title: "deepseek-v4-flash-vision-exp on deepseek: the input rate record"
description: "The menu quotes a million tokens. How much for one serving? Price 8,192 input and 1,000 output tokens for deepseek-v4-flash-vision-exp on deepseek using the 2026-08-21 Models.dev snapshot. Base text cost comes to about USD 0.00142688."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "按百万标价，问一次究竟花多少？2026-08-21 的 Models.dev 给 deepseek 上的 deepseek-v4-flash-vision-exp 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00142688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-flash-vision-exp` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.14 |
| output rate (USD per million tokens) | 0.28 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 384000 |

[Models.dev · 2026-08-21](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f531977ba7de896f96b26a83181fa96d625d7de0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/models/deepseek/deepseek-v4-flash-vision-exp.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00142688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.14 ÷ 1,000,000 = 0.00114688` |
| Output | `1,000 × 0.28 ÷ 1,000,000 = 0.00028` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `deepseek / deepseek-v4-flash-vision-exp`, 100 original requests cost USD 0.142688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0938784. That is USD 0.0488096 less.

## A question to consider

For 110 calls to `deepseek / deepseek-v4-flash-vision-exp` with 4,096 input tokens each and a budget of USD 0.142688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
