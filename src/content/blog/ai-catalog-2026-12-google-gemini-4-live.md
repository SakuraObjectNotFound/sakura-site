---
title: "gemini-4-live on google: the output rate record"
description: "The 2026-12-03 catalog entry for gemini-4-live records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.010644."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-12-03 的 Models.dev 记录列出了 gemini-4-live 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.010644 美元。"
---

## Read the versioned record

This entry concerns model ID `gemini-4-live` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.75 |
| output rate (USD per million tokens) | 4.5 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a52a4d07ed9fe7a72a170575bc80230147982ae4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/models/google/gemini-4-live.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.010644.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-12/)

## Reflections

Another 1,000 tokens of output add USD 0.0045 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
