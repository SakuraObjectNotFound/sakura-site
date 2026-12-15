---
title: "gpt-6-sol on openai: the output rate record"
description: "The output rate steals the show. Keep the input on the ledger too. At openai rates in Models.dev on 2026-09-22, gpt-6-sol costs about USD 0.026384 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-09-23
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-22", "source": "https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "输出单价抢镜，别让输入悄悄溜出账本。按 Models.dev 2026-09-22 的 openai 记录，gpt-6-sol 输入 8,192、输出 1,000 个 token，基础文本费约 0.026384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-6-sol` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-22](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/providers/openai/models/gpt-6-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/67cb71f2b5ea59a6d076a70a509cdbe663e152c7) · [Model TOML](https://github.com/anomalyco/models.dev/blob/67cb71f2b5ea59a6d076a70a509cdbe663e152c7/models/openai/gpt-6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.026384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `openai / gpt-6-sol`, 100 original requests cost USD 2.6384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.00112. That is USD 0.63728 less.

## A question to consider

For 110 calls to `openai / gpt-6-sol` with 4,096 input tokens each and a budget of USD 2.6384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
