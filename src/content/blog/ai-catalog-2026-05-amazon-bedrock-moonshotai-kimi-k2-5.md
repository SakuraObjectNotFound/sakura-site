---
title: "moonshotai.kimi-k2.5 on amazon-bedrock: the context limit record"
description: "Print a dated receipt for a sample conversation. Price 8,192 input and 1,000 output tokens for moonshotai.kimi-k2.5 on amazon-bedrock using the 2026-05-19 Models.dev snapshot. Base text cost comes to about USD 0.0079152."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "给这次对话打一张带日期的小票。2026-05-19 的 Models.dev 给 amazon-bedrock 上的 moonshotai.kimi-k2.5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0079152 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `moonshotai.kimi-k2.5` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.6 | 0.6 |
| output rate (USD per million tokens) | 3 | 3 |
| context limit (tokens) | 256000 | 262143 |
| output limit (tokens) | 256000 | 16000 |

[Models.dev · 2026-05-19](https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/356bc79d08d2da45c524fb77abfec2f1f4e3c928)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0079152**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| Output | `1,000 × 3 ÷ 1,000,000 = 0.003` |

At the previous rates, the same request would cost USD 0.0079152.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `amazon-bedrock / moonshotai.kimi-k2.5`, 100 original requests cost USD 0.79152. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.600336. That is USD 0.191184 less.

## A question to consider

For 110 calls to `amazon-bedrock / moonshotai.kimi-k2.5` with 4,096 input tokens each and a budget of USD 0.79152, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
