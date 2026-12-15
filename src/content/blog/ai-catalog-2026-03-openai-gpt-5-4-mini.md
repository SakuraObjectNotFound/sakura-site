---
title: "gpt-5.4-mini on openai: the output rate record"
description: "Wrote a novella for a prompt? Let the calculator read it first. At openai rates in Models.dev on 2026-03-17, gpt-5.4-mini costs about USD 0.010644 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-03-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-17", "source": "https://github.com/anomalyco/models.dev/blob/74099b7c9ca592e6606ecb7ad85413d0a6713528/providers/openai/models/gpt-5.4-mini.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "提示词写成小论文，先让计算器读一遍。按 Models.dev 2026-03-17 的 openai 记录，gpt-5.4-mini 输入 8,192、输出 1,000 个 token，基础文本费约 0.010644 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.4-mini` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.75 |
| output rate (USD per million tokens) | 4.5 |
| context limit (tokens) | 400000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-03-17](https://github.com/anomalyco/models.dev/blob/74099b7c9ca592e6606ecb7ad85413d0a6713528/providers/openai/models/gpt-5.4-mini.toml) · [Git](https://github.com/anomalyco/models.dev/commit/74099b7c9ca592e6606ecb7ad85413d0a6713528)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.010644**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.75 ÷ 1,000,000 = 0.006144` |
| Output | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `openai / gpt-5.4-mini`, 100 original requests cost USD 1.0644. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.83292. That is USD 0.23148 less.

## A question to consider

For 110 calls to `openai / gpt-5.4-mini` with 4,096 input tokens each and a budget of USD 1.0644, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
