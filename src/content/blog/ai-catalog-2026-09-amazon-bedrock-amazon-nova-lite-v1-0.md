---
title: "amazon.nova-lite-v1:0 on amazon-bedrock: the output limit record"
description: "The 2026-09-11 catalog entry for amazon.nova-lite-v1:0 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00073152."
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-09-11 的 Models.dev 记录列出了 amazon.nova-lite-v1:0 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00073152 美元。"
---

## Read the versioned record

This entry concerns model ID `amazon.nova-lite-v1:0` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.06 | 0.06 |
| output rate (USD per million tokens) | 0.24 | 0.24 |
| context limit (tokens) | 300000 | 300000 |
| output limit (tokens) | 8192 | 10000 |

[Models.dev · 2026-09-11](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/models/amazon/nova-lite.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00073152.Applying the previous rates to the same traffic gives USD 0.00073152.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-09/)

## Reflections

I would test the revised output limit of 10000 and keep the previous boundary of 8192 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
