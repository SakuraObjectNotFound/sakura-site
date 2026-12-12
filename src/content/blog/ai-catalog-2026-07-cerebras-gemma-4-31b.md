---
title: "gemma-4-31b on cerebras: the input rate record"
description: "The 2026-07-01 catalog entry for gemma-4-31b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00960008."
pubDate: 2026-07-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-01", "source": "https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cerebras"]
featured: false
draft: false
summaryZh: "2026-07-01 的 Models.dev 记录列出了 gemma-4-31b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00960008 美元。"
---

## Read the versioned record

This entry concerns model ID `gemma-4-31b` on cerebras. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.99 |
| output rate (USD per million tokens) | 1.49 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 40960 |

[Models.dev · 2026-07-01](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fbd0eac493ef91be30dfc1a68291833e5d7c3f17) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/models/google/gemma-4-31b-it.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00960008.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-07/)

## Reflections

Another 1,000 tokens of output add USD 0.00149 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
