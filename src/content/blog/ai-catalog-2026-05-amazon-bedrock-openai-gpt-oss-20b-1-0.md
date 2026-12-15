---
title: "openai.gpt-oss-20b-1:0 on amazon-bedrock: the output limit record"
description: "At amazon-bedrock rates in Models.dev on 2026-05-13, openai.gpt-oss-20b-1:0 costs about USD 0.00087344 in base text fees for 8,192 tokens in and 1,000 out. Print a dated receipt for a sample conversation."
pubDate: 2026-05-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-13", "source": "https://github.com/anomalyco/models.dev/blob/3480bc59928dfa95c36e1b7ef4267e476dafec10/providers/amazon-bedrock/models/openai.gpt-oss-20b-1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-05-13 的 amazon-bedrock 记录，openai.gpt-oss-20b-1:0 输入 8,192、输出 1,000 个 token，基础文本费约 0.00087344 美元。给这次对话打一张带日期的小票。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `openai.gpt-oss-20b-1:0` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.07 | 0.07 |
| output rate (USD per million tokens) | 0.3 | 0.3 |
| context limit (tokens) | 128000 | 128000 |
| output limit (tokens) | 4096 | 16384 |

[Models.dev · 2026-05-13](https://github.com/anomalyco/models.dev/blob/3480bc59928dfa95c36e1b7ef4267e476dafec10/providers/amazon-bedrock/models/openai.gpt-oss-20b-1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/3480bc59928dfa95c36e1b7ef4267e476dafec10)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00087344**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.07 ÷ 1,000,000 = 0.00057344` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

At the previous rates, the same request would cost USD 0.00087344.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `amazon-bedrock / openai.gpt-oss-20b-1:0`, 100 original requests cost USD 0.087344. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0645392. That is USD 0.0228048 less.

## A question to consider

For 110 calls to `amazon-bedrock / openai.gpt-oss-20b-1:0` with 4,096 input tokens each and a budget of USD 0.087344, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
