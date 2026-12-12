---
title: "openai/gpt-oss-20b on huggingface: the output rate record"
description: "The 2026-07-06 catalog entry for openai/gpt-oss-20b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0013192."
pubDate: 2026-07-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-06", "source": "https://github.com/anomalyco/models.dev/blob/f867c07abba03e1fe3da51e816b2c158ff6ccf48/providers/huggingface/models/openai/gpt-oss-20b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-07-06 的 Models.dev 记录列出了 openai/gpt-oss-20b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0013192 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai/gpt-oss-20b` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.5 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 32768 |

[Models.dev · 2026-07-06](https://github.com/anomalyco/models.dev/blob/f867c07abba03e1fe3da51e816b2c158ff6ccf48/providers/huggingface/models/openai/gpt-oss-20b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f867c07abba03e1fe3da51e816b2c158ff6ccf48) · [Model TOML](https://github.com/anomalyco/models.dev/blob/f867c07abba03e1fe3da51e816b2c158ff6ccf48/models/openai/gpt-oss-20b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0013192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.5 ÷ 1,000,000 = 0.0005` |

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `huggingface / openai/gpt-oss-20b`, 100 original requests cost USD 0.13192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.100056. That is USD 0.031864 less.

## A question to consider

For 110 calls to `huggingface / openai/gpt-oss-20b` with 4,096 input tokens each and a budget of USD 0.13192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
