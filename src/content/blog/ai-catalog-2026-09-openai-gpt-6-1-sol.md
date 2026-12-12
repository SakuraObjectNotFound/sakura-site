---
title: "gpt-6.1-sol on openai: the output rate record"
description: "The 2026-09-29 catalog entry for gpt-6.1-sol records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.026384."
pubDate: 2026-09-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-29", "source": "https://github.com/anomalyco/models.dev/blob/ae762dbd8d0e185e831d37a696199ac28c979aa6/providers/openai/models/gpt-6.1-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-09-29 的 Models.dev 记录列出了 gpt-6.1-sol 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.026384 美元。"
---

## Read the versioned record

This entry concerns model ID `gpt-6.1-sol` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 10 |
| context limit (tokens) | 1050000 |
| output limit (tokens) | 128000 |

[Models.dev · 2026-09-29](https://github.com/anomalyco/models.dev/blob/ae762dbd8d0e185e831d37a696199ac28c979aa6/providers/openai/models/gpt-6.1-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ae762dbd8d0e185e831d37a696199ac28c979aa6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ae762dbd8d0e185e831d37a696199ac28c979aa6/models/openai/gpt-6.1-sol.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.026384.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-09/)

## Reflections

Another 1,000 tokens of output add USD 0.01 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
