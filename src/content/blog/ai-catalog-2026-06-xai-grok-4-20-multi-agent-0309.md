---
title: "grok-4.20-multi-agent-0309 on xai: the context limit record"
description: "The 2026-06-09 catalog entry for grok-4.20-multi-agent-0309 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.01274."
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-multi-agent-0309.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "2026-06-09 的 Models.dev 记录列出了 grok-4.20-multi-agent-0309 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.01274 美元。"
---

## Read the versioned record

This entry concerns model ID `grok-4.20-multi-agent-0309` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.25 | 1.25 |
| output rate (USD per million tokens) | 2.5 | 2.5 |
| context limit (tokens) | 2000000 | 1000000 |
| output limit (tokens) | 30000 | 30000 |

[Models.dev · 2026-06-09](https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-multi-agent-0309.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b6e8a23d766e720bf00882d9707670184d336fe6)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.01274.Applying the previous rates to the same traffic gives USD 0.01274.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-06/)

## Reflections

I would test the revised context limit of 1000000 and keep the previous boundary of 2000000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
