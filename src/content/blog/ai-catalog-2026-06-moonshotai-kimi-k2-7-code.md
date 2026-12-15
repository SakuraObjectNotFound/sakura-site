---
title: "kimi-k2.7-code on moonshotai: the output rate record"
description: "Wrote a novella for a prompt? Let the calculator read it first. At moonshotai rates in Models.dev on 2026-06-12, kimi-k2.7-code costs about USD 0.0117824 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-06-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-12", "source": "https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
summaryZh: "提示词写成小论文，先让计算器读一遍。按 Models.dev 2026-06-12 的 moonshotai 记录，kimi-k2.7-code 输入 8,192、输出 1,000 个 token，基础文本费约 0.0117824 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `kimi-k2.7-code` on moonshotai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.95 |
| output rate (USD per million tokens) | 4 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-12](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml) · [Git](https://github.com/anomalyco/models.dev/commit/32f2c6de2a781b8d894dd12e9706dee5663a48eb) · [Model TOML](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/models/moonshotai/kimi-k2.7-code.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0117824**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.95 ÷ 1,000,000 = 0.0077824` |
| Output | `1,000 × 4 ÷ 1,000,000 = 0.004` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `moonshotai / kimi-k2.7-code`, 100 original requests cost USD 1.17824. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.868032. That is USD 0.310208 less.

## A question to consider

For 110 calls to `moonshotai / kimi-k2.7-code` with 4,096 input tokens each and a budget of USD 1.17824, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
