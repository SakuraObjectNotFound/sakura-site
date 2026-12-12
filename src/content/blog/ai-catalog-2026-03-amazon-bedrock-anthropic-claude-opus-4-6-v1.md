---
title: "anthropic.claude-opus-4-6-v1 on amazon-bedrock: the context limit record"
description: "The 2026-03-18 catalog entry for anthropic.claude-opus-4-6-v1 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.06596."
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-03-18 的 Models.dev 记录列出了 anthropic.claude-opus-4-6-v1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
---

## Read the versioned record

This entry concerns model ID `anthropic.claude-opus-4-6-v1` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5 |
| output rate (USD per million tokens) | 25 | 25 |
| context limit (tokens) | 200000 | 1000000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0527f019af878175cf161af5dfe78c72bb311f50)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.06596.Applying the previous rates to the same traffic gives USD 0.06596.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-03/)

## Reflections

I would test the revised context limit of 1000000 and keep the previous boundary of 200000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
