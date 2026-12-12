---
title: "MiniMaxAI/MiniMax-M3.1-Flash on huggingface: the output rate record"
description: "The 2026-10-26 catalog entry for MiniMaxAI/MiniMax-M3.1-Flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0018288."
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-10-26 的 Models.dev 记录列出了 MiniMaxAI/MiniMax-M3.1-Flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0018288 美元。"
---

## Read the versioned record

This entry concerns model ID `MiniMaxAI/MiniMax-M3.1-Flash` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.15 |
| output rate (USD per million tokens) | 0.6 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 512000 |

[Models.dev · 2026-10-26](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0c7d956dbce18ce94129c784451719b8f83ed235) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/models/minimax/MiniMax-M3.1-Flash.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0018288.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-10/)

## Reflections

Another 1,000 tokens of output add USD 0.0006 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
