---
title: "kimi-k2.7-code on moonshotai: the output rate record"
description: "The 2026-06-12 catalog entry for kimi-k2.7-code records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0117824."
pubDate: 2026-06-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-12", "source": "https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
summaryZh: "2026-06-12 的 Models.dev 记录列出了 kimi-k2.7-code 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0117824 美元。"
---

## Read the versioned record

This entry concerns model ID `kimi-k2.7-code` on moonshotai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.95 |
| output rate (USD per million tokens) | 4 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-12](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml) · [Git](https://github.com/anomalyco/models.dev/commit/32f2c6de2a781b8d894dd12e9706dee5663a48eb) · [Model TOML](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/models/moonshotai/kimi-k2.7-code.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0117824.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-06/)

## Reflections

Another 1,000 tokens of output add USD 0.004 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
