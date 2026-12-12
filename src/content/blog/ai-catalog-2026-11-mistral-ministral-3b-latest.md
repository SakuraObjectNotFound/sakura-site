---
title: "ministral-3b-latest on mistral: the output limit record"
description: "The 2026-11-23 catalog entry for ministral-3b-latest records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0009192."
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-3b-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-11-23 的 Models.dev 记录列出了 ministral-3b-latest 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0009192 美元。"
---

## Read the versioned record

This entry concerns model ID `ministral-3b-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.1 |
| output rate (USD per million tokens) | 0.1 | 0.1 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 128000 | 131072 |

[Models.dev · 2026-11-23](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-3b-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a6dee4f194b473a5c22fc446827eba899604d807) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/models/mistral/ministral-3-3b-instruct-2512.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0009192.Applying the previous rates to the same traffic gives USD 0.0009192.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would test the revised output limit of 131072 and keep the previous boundary of 128000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
