---
title: "openai.gpt-5.6-terra on amazon-bedrock: the input rate record"
description: "The 2026-07-31 catalog entry for openai.gpt-5.6-terra records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0312224."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-07-31 的 Models.dev 记录列出了 openai.gpt-5.6-terra 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0312224 美元。"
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

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0312224.Applying the previous rates to the same traffic gives USD 0.03548.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-07/)

## Reflections

Another 1,000 tokens of output add USD 0.0132 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
