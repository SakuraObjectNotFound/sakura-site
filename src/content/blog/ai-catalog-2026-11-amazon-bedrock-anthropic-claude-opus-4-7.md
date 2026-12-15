---
title: "anthropic.claude-opus-4-7 on amazon-bedrock: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for anthropic.claude-opus-4-7 on amazon-bedrock using the 2026-11-19 Models.dev snapshot. Base text cost comes to about USD 0.072556. How much change for a stack of reading and a page of homework?"
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-opus-4-7.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-11-19 的 Models.dev 给 amazon-bedrock 上的 anthropic.claude-opus-4-7 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.072556 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `anthropic.claude-opus-4-7` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5.5 |
| output rate (USD per million tokens) | 25 | 27.5 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-11-19](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-opus-4-7.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/models/anthropic/claude-opus-4-7.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.072556**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 5.5 ÷ 1,000,000 = 0.045056` |
| Output | `1,000 × 27.5 ÷ 1,000,000 = 0.0275` |

At the previous rates, the same request would cost USD 0.06596.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `amazon-bedrock / anthropic.claude-opus-4-7`, 100 original requests cost USD 7.2556. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 5.50308. That is USD 1.75252 less.

## A question to consider

For 110 calls to `amazon-bedrock / anthropic.claude-opus-4-7` with 4,096 input tokens each and a budget of USD 7.2556, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
