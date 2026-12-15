---
title: "openai.gpt-5.6-luna on amazon-bedrock: the input rate record"
description: "Packing the context window? Save a seat for the bill. Price 8,192 input and 1,000 output tokens for openai.gpt-5.6-luna on amazon-bedrock using the 2026-07-31 Models.dev snapshot. Base text cost comes to about USD 0.00312224."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-luna.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "把上下文往里塞时，记得给账单也留个座。2026-07-31 的 Models.dev 给 amazon-bedrock 上的 openai.gpt-5.6-luna 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00312224 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-5.6-luna` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1 | 0.22 |
| output rate (USD per million tokens) | 6 | 1.32 |
| context limit (tokens) | 272000 | 272000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-luna.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/models/openai/gpt-5.6-luna.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00312224**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.22 ÷ 1,000,000 = 0.00180224` |
| Output | `1,000 × 1.32 ÷ 1,000,000 = 0.00132` |

At the previous rates, the same request would cost USD 0.014192.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-5.6-luna`, 100 original requests cost USD 0.312224. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2443232. That is USD 0.0679008 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-5.6-luna` with 4,096 input tokens each and a budget of USD 0.312224, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
