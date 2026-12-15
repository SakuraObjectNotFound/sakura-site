---
title: "claude-opus-5-5 on anthropic: the output rate record"
description: "At anthropic rates in Models.dev on 2026-09-22, claude-opus-5-5 costs about USD 0.052768 in base text fees for 8,192 tokens in and 1,000 out. The output rate steals the show. Keep the input on the ledger too."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://github.com/anomalyco/models.dev/blob/1ba7a9dff9a2be54e824d7211475b8d9d3b4c5de/providers/anthropic/models/claude-opus-5-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-09-22 的 anthropic 记录，claude-opus-5-5 输入 8,192、输出 1,000 个 token，基础文本费约 0.052768 美元。输出单价抢镜，别让输入悄悄溜出账本。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `claude-opus-5-5` on anthropic. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 4 |
| output rate (USD per million tokens) | 20 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-22](https://github.com/anomalyco/models.dev/blob/1ba7a9dff9a2be54e824d7211475b8d9d3b4c5de/providers/anthropic/models/claude-opus-5-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1ba7a9dff9a2be54e824d7211475b8d9d3b4c5de) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1ba7a9dff9a2be54e824d7211475b8d9d3b4c5de/models/anthropic/claude-opus-5-5.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.052768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 4 ÷ 1,000,000 = 0.032768` |
| Output | `1,000 × 20 ÷ 1,000,000 = 0.02` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `anthropic / claude-opus-5-5`, 100 original requests cost USD 5.2768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 4.00224. That is USD 1.27456 less.

## A question to consider

For 110 calls to `anthropic / claude-opus-5-5` with 4,096 input tokens each and a budget of USD 5.2768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
