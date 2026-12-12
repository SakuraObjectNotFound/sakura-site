---
title: "gpt-5.5 on openai: the output limit record"
description: "The 2026-04-26 catalog entry for gpt-5.5 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.07096."
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-04-26 的 Models.dev 记录列出了 gpt-5.5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.07096 美元。"
---

## Read the versioned record

This entry concerns model ID `gpt-5.5` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 5 | 5 |
| output rate (USD per million tokens) | 30 | 30 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 130000 | 128000 |

[Models.dev · 2026-04-26](https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c5c803f4153a6b8c9023115a7827dda805aedebd)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.07096.Applying the previous rates to the same traffic gives USD 0.07096.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would test the revised output limit of 128000 and keep the previous boundary of 130000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
