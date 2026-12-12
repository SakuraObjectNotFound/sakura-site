---
title: "qwen/qwen3-32b on groq: the output limit record"
description: "The 2026-04-02 catalog entry for qwen/qwen3-32b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00296568."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "groq"]
featured: false
draft: false
summaryZh: "2026-04-02 的 Models.dev 记录列出了 qwen/qwen3-32b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00296568 美元。"
---

## Read the versioned record

This entry concerns model ID `qwen/qwen3-32b` on groq. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.29 | 0.29 |
| output rate (USD per million tokens) | 0.59 | 0.59 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 16384 | 40960 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00296568.Applying the previous rates to the same traffic gives USD 0.00296568.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would test the revised output limit of 40960 and keep the previous boundary of 16384 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
