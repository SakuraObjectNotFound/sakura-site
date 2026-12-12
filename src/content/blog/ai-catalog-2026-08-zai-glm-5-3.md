---
title: "glm-5.3 on zai: the output rate record"
description: "The 2026-08-25 catalog entry for glm-5.3 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0158688."
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://github.com/anomalyco/models.dev/blob/a1ccdac2cf87c9491d230362c8c930b03ad121c4/providers/zai/models/glm-5.3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
summaryZh: "2026-08-25 的 Models.dev 记录列出了 glm-5.3 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
---

## Read the versioned record

This entry concerns model ID `glm-5.3` on zai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.4 |
| output rate (USD per million tokens) | 4.4 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-08-25](https://github.com/anomalyco/models.dev/blob/a1ccdac2cf87c9491d230362c8c930b03ad121c4/providers/zai/models/glm-5.3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a1ccdac2cf87c9491d230362c8c930b03ad121c4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a1ccdac2cf87c9491d230362c8c930b03ad121c4/models/zhipuai/glm-5.3.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0158688.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.0044 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
