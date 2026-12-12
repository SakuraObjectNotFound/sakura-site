---
title: "grok-4.7 on xai: the input rate record"
description: "The 2026-09-21 catalog entry for grok-4.7 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.022384."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "2026-09-21 的 Models.dev 记录列出了 grok-4.7 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.022384 美元。"
---

## Read the versioned record

This entry concerns model ID `grok-4.7` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 6 |
| context limit (tokens) | 500000 |
| output limit (tokens) | 500000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ce2cb0547484fb62bee8813352123d5a6a5f550b) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/models/xai/grok-4.7.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.022384.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-09/)

## Reflections

Another 1,000 tokens of output add USD 0.006 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
