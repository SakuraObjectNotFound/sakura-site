---
title: "openai.gpt-6.1-terra on amazon-bedrock: the output rate record"
description: "Line up the zeroes to price a single call. At amazon-bedrock rates in Models.dev on 2026-10-28, openai.gpt-6.1-terra costs about USD 0.0145112 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/providers/amazon-bedrock/models/openai.gpt-6.1-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-10-28 的 amazon-bedrock 记录，openai.gpt-6.1-terra 输入 8,192、输出 1,000 个 token，基础文本费约 0.0145112 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-6.1-terra` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.1 |
| output rate (USD per million tokens) | 5.5 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-10-28](https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/providers/amazon-bedrock/models/openai.gpt-6.1-terra.toml) · [Git](https://github.com/anomalyco/models.dev/commit/849623424764ce70c73e5d390cbbcaf527a41354) · [Model TOML](https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/models/openai/gpt-6.1-terra.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0145112**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.1 ÷ 1,000,000 = 0.0090112` |
| Output | `1,000 × 5.5 ÷ 1,000,000 = 0.0055` |

[This month in AI](/ai/month/2026-10/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-6.1-terra`, 100 original requests cost USD 1.45112. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.100616. That is USD 0.350504 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-6.1-terra` with 4,096 input tokens each and a budget of USD 1.45112, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
