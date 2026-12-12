---
title: "qwen3.5-27b on alibaba: the output rate record"
description: "The 2026-04-27 catalog entry for qwen3.5-27b records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0048576."
pubDate: 2026-04-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://github.com/anomalyco/models.dev/blob/fb297153e43f74a75bda866572d8e2c1e7ffe23b/providers/alibaba/models/qwen3.5-27b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-04-27 的 Models.dev 记录列出了 qwen3.5-27b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0048576 美元。"
---

## Read the versioned record

This entry concerns model ID `qwen3.5-27b` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.3 |
| output rate (USD per million tokens) | 2.4 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-04-27](https://github.com/anomalyco/models.dev/blob/fb297153e43f74a75bda866572d8e2c1e7ffe23b/providers/alibaba/models/qwen3.5-27b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fb297153e43f74a75bda866572d8e2c1e7ffe23b)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0048576.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-04/)

## Reflections

Another 1,000 tokens of output add USD 0.0024 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
