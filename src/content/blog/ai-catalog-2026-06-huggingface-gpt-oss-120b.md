---
title: "openai/gpt-oss-120b on huggingface: the input rate record"
description: "The output rate steals the show. Keep the input on the ledger too. At huggingface rates in Models.dev on 2026-06-28, openai/gpt-oss-120b costs about USD 0.002738 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-06-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-28", "source": "https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "输出单价抢镜，别让输入悄悄溜出账本。按 Models.dev 2026-06-28 的 huggingface 记录，openai/gpt-oss-120b 输入 8,192、输出 1,000 个 token，基础文本费约 0.002738 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai/gpt-oss-120b` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.25 |
| output rate (USD per million tokens) | 0.69 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 32768 |

[Models.dev · 2026-06-28](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/06586c19921beb62fbce1a500447a5e9bc85a9c4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/models/openai/gpt-oss-120b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.002738**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 0.69 ÷ 1,000,000 = 0.00069` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `huggingface / openai/gpt-oss-120b`, 100 original requests cost USD 0.2738. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.18854. That is USD 0.08526 less.

## A question to consider

For 110 calls to `huggingface / openai/gpt-oss-120b` with 4,096 input tokens each and a budget of USD 0.2738, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
