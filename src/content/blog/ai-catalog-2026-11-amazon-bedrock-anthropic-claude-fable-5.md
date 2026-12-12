---
title: "anthropic.claude-fable-5 on amazon-bedrock: the input rate record"
description: "The 2026-11-19 catalog entry for anthropic.claude-fable-5 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.145112."
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-fable-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-11-19 的 Models.dev 记录列出了 anthropic.claude-fable-5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.145112 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `anthropic.claude-fable-5` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 10 | 11 |
| output rate (USD per million tokens) | 50 | 55 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-11-19](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-fable-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/models/anthropic/claude-fable-5.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.145112**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 11 ÷ 1,000,000 = 0.090112` |
| Output | `1,000 × 55 ÷ 1,000,000 = 0.055` |

At the previous rates, the same request would cost USD 0.13192.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `amazon-bedrock / anthropic.claude-fable-5`, 100 original requests cost USD 14.5112. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 11.00616. That is USD 3.50504 less.

## A question to consider

For 110 calls to `amazon-bedrock / anthropic.claude-fable-5` with 4,096 input tokens each and a budget of USD 14.5112, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
