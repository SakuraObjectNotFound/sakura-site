---
title: "openai.gpt-oss-120b-1:0 on amazon-bedrock: the output limit record"
description: "Price 8,192 input and 1,000 output tokens for openai.gpt-oss-120b-1:0 on amazon-bedrock using the 2026-05-13 Models.dev snapshot. Base text cost comes to about USD 0.0018288. One exchange, two price tags. Give each a line on the receipt."
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://github.com/anomalyco/models.dev/blob/3480bc59928dfa95c36e1b7ef4267e476dafec10/providers/amazon-bedrock/models/openai.gpt-oss-120b-1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-05-13 的 Models.dev 给 amazon-bedrock 上的 openai.gpt-oss-120b-1:0 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0018288 美元。一问一答，两个价签，算钱得分两行。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-oss-120b-1:0` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.15 | 0.15 |
| output rate (USD per million tokens) | 0.6 | 0.6 |
| context limit (tokens) | 128000 | 128000 |
| output limit (tokens) | 4096 | 16384 |

[Models.dev · 2026-05-13](https://github.com/anomalyco/models.dev/blob/3480bc59928dfa95c36e1b7ef4267e476dafec10/providers/amazon-bedrock/models/openai.gpt-oss-120b-1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/3480bc59928dfa95c36e1b7ef4267e476dafec10)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0018288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.6 ÷ 1,000,000 = 0.0006` |

At the previous rates, the same request would cost USD 0.0018288.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-oss-120b-1:0`, 100 original requests cost USD 0.18288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.133584. That is USD 0.049296 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-oss-120b-1:0` with 4,096 input tokens each and a budget of USD 0.18288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
