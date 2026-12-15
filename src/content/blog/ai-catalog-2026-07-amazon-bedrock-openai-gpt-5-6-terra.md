---
title: "openai.gpt-5.6-terra on amazon-bedrock: the input rate record"
description: "At amazon-bedrock rates in Models.dev on 2026-07-31, openai.gpt-5.6-terra costs about USD 0.0312224 in base text fees for 8,192 tokens in and 1,000 out. A long question and a short answer. Which side runs up the bill?"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-07-31 的 amazon-bedrock 记录，openai.gpt-5.6-terra 输入 8,192、输出 1,000 个 token，基础文本费约 0.0312224 美元。长问题、短回答，账单偏向哪一头？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-5.6-terra` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2.5 | 2.2 |
| output rate (USD per million tokens) | 15 | 13.2 |
| context limit (tokens) | 272000 | 272000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-terra.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/models/openai/gpt-5.6-terra.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0312224**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.2 ÷ 1,000,000 = 0.0180224` |
| Output | `1,000 × 13.2 ÷ 1,000,000 = 0.0132` |

At the previous rates, the same request would cost USD 0.03548.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-5.6-terra`, 100 original requests cost USD 3.12224. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.443232. That is USD 0.679008 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-5.6-terra` with 4,096 input tokens each and a budget of USD 3.12224, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
