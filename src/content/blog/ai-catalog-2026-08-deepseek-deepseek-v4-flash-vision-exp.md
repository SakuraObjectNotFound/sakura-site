---
title: "deepseek-v4-flash-vision-exp on deepseek: the input rate record"
description: "The 2026-08-21 catalog entry for deepseek-v4-flash-vision-exp records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00142688."
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "2026-08-21 的 Models.dev 记录列出了 deepseek-v4-flash-vision-exp 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00142688 美元。"
---

## Read the versioned record

This entry concerns model ID `deepseek-v4-flash-vision-exp` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.14 |
| output rate (USD per million tokens) | 0.28 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 384000 |

[Models.dev · 2026-08-21](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f531977ba7de896f96b26a83181fa96d625d7de0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/models/deepseek/deepseek-v4-flash-vision-exp.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00142688.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.00028 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
