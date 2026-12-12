---
title: "openai/gpt-oss-120b on huggingface: the input rate record"
description: "The 2026-06-28 catalog entry for openai/gpt-oss-120b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.002738."
pubDate: 2026-06-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-28", "source": "https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-06-28 的 Models.dev 记录列出了 openai/gpt-oss-120b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.002738 美元。"
---

## Read the versioned record

This entry concerns model ID `openai/gpt-oss-120b` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.25 |
| output rate (USD per million tokens) | 0.69 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 32768 |

[Models.dev · 2026-06-28](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/06586c19921beb62fbce1a500447a5e9bc85a9c4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/models/openai/gpt-oss-120b.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.002738.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-06/)

## Reflections

Another 1,000 tokens of output add USD 0.00069 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
