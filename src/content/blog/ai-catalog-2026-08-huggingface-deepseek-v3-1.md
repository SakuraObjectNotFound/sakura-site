---
title: "deepseek-ai/DeepSeek-V3.1 on huggingface: the output rate record"
description: "The 2026-08-06 catalog entry for deepseek-ai/DeepSeek-V3.1 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00321184."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://github.com/anomalyco/models.dev/blob/0b3c410a0186c01da5d875e85a41815b17483655/providers/huggingface/models/deepseek-ai/DeepSeek-V3.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-08-06 的 Models.dev 记录列出了 deepseek-ai/DeepSeek-V3.1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00321184 美元。"
---

## Read the versioned record

This entry concerns model ID `deepseek-ai/DeepSeek-V3.1` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.27 |
| output rate (USD per million tokens) | 1 |
| context limit (tokens) | 131072 |
| output limit (tokens) | 8192 |

[Models.dev · 2026-08-06](https://github.com/anomalyco/models.dev/blob/0b3c410a0186c01da5d875e85a41815b17483655/providers/huggingface/models/deepseek-ai/DeepSeek-V3.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0b3c410a0186c01da5d875e85a41815b17483655) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0b3c410a0186c01da5d875e85a41815b17483655/models/deepseek/deepseek-v3.1.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00321184.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.001 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
