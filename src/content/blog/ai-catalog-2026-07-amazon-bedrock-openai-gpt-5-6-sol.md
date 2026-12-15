---
title: "openai.gpt-5.6-sol on amazon-bedrock: the input rate record"
description: "The model takes the question. The calculator takes the check. Price 8,192 input and 1,000 output tokens for openai.gpt-5.6-sol on amazon-bedrock using the 2026-07-31 Models.dev snapshot. Base text cost comes to about USD 0.078056."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。2026-07-31 的 Models.dev 给 amazon-bedrock 上的 openai.gpt-5.6-sol 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.078056 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-5.6-sol` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5.5 |
| output rate (USD per million tokens) | 30 | 33 |
| context limit (tokens) | 272000 | 272000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/models/openai/gpt-5.6-sol.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.078056**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5.5 ÷ 1,000,000 = 0.045056` |
| Output | `1,000 × 33 ÷ 1,000,000 = 0.033` |

At the previous rates, the same request would cost USD 0.07096.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-5.6-sol`, 100 original requests cost USD 7.8056. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 6.10808. That is USD 1.69752 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-5.6-sol` with 4,096 input tokens each and a budget of USD 7.8056, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
