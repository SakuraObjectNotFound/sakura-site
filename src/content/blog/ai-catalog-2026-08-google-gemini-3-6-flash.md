---
title: "gemini-3.6-flash on google: the input rate record"
description: "The 2026-08-21 catalog entry for gemini-3.6-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.009894."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/providers/google/models/gemini-3.6-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-08-21 的 Models.dev 记录列出了 gemini-3.6-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.009894 美元。"
---

## Read the versioned record

This entry concerns model ID `gemini-3.6-flash` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.5 | 0.75 |
| output rate (USD per million tokens) | 7.5 | 3.75 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-08-21](https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/providers/google/models/gemini-3.6-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/501c0d8797561e9a048c93b3fb1bf67a57e3fe89) · [Model TOML](https://github.com/anomalyco/models.dev/blob/501c0d8797561e9a048c93b3fb1bf67a57e3fe89/models/google/gemini-3.6-flash.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.009894.Applying the previous rates to the same traffic gives USD 0.019788.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.00375 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
