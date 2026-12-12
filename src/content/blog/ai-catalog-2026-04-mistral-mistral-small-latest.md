---
title: "mistral-small-latest on mistral: the input rate record"
description: "The 2026-04-02 catalog entry for mistral-small-latest records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0018288."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/mistral/models/mistral-small-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-04-02 的 Models.dev 记录列出了 mistral-small-latest 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0018288 美元。"
---

## Read the versioned record

This entry concerns model ID `mistral-small-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.15 |
| output rate (USD per million tokens) | 0.3 | 0.6 |
| context limit (tokens) | 128000 | 256000 |
| output limit (tokens) | 16384 | 256000 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/mistral/models/mistral-small-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0018288.Applying the previous rates to the same traffic gives USD 0.0011192.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-04/)

## Reflections

Another 1,000 tokens of output add USD 0.0006 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
