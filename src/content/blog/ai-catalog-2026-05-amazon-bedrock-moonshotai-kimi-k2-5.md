---
title: "moonshotai.kimi-k2.5 on amazon-bedrock: the context limit record"
description: "The 2026-05-19 catalog entry for moonshotai.kimi-k2.5 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0079152."
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "2026-05-19 的 Models.dev 记录列出了 moonshotai.kimi-k2.5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0079152 美元。"
---

## Read the versioned record

This entry concerns model ID `moonshotai.kimi-k2.5` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.6 | 0.6 |
| output rate (USD per million tokens) | 3 | 3 |
| context limit (tokens) | 256000 | 262143 |
| output limit (tokens) | 256000 | 16000 |

[Models.dev · 2026-05-19](https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/356bc79d08d2da45c524fb77abfec2f1f4e3c928)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0079152.Applying the previous rates to the same traffic gives USD 0.0079152.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would test the revised context limit of 262143 and keep the previous boundary of 256000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
