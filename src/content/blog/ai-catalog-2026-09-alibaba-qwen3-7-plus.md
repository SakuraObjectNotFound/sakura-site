---
title: "qwen3.7-plus on alibaba: the input rate record"
description: "The 2026-09-28 catalog entry for qwen3.7-plus records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0048768."
pubDate: 2026-09-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-28", "source": "https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.7-plus.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-09-28 的 Models.dev 记录列出了 qwen3.7-plus 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0048768 美元。"
---

## Read the versioned record

This entry concerns model ID `qwen3.7-plus` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.4 |
| output rate (USD per million tokens) | 3 | 1.6 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-09-28](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.7-plus.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5bb82699001d63ffd26e09b9a40dcea764131a4b)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0048768.Applying the previous rates to the same traffic gives USD 0.007096.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-09/)

## Reflections

Another 1,000 tokens of output add USD 0.0016 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
