---
title: "qwen3.8-27b on alibaba: the context limit record"
description: "The 2026-11-24 catalog entry for qwen3.8-27b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.007096."
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-11-24 的 Models.dev 记录列出了 qwen3.8-27b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.007096 美元。"
---

## Read the versioned record

This entry concerns model ID `qwen3.8-27b` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.5 |
| output rate (USD per million tokens) | 3 | 3 |
| context limit (tokens) | 262144 | 1000000 |
| output limit (tokens) | 32768 | 131072 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6e08b664cab89d450bd86636b1de46b1632df8a0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/models/alibaba/qwen3.8-27b.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.007096.Applying the previous rates to the same traffic gives USD 0.007096.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would test the revised context limit of 1000000 and keep the previous boundary of 262144 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
