---
title: "deepseek-ai/DeepSeek-V4-Flash on siliconflow: the input rate record"
description: "The 2026-09-21 catalog entry for deepseek-ai/DeepSeek-V4-Flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00134496."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "2026-09-21 的 Models.dev 记录列出了 deepseek-ai/DeepSeek-V4-Flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00134496 美元。"
---

## Read the versioned record

This entry concerns model ID `deepseek-ai/DeepSeek-V4-Flash` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.14 | 0.13 |
| output rate (USD per million tokens) | 0.28 | 0.28 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 384000 | 384000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/12465a3b1719412cc202a20b1d02a5f9f61672af) · [Model TOML](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/models/deepseek/deepseek-v4-flash.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00134496.Applying the previous rates to the same traffic gives USD 0.00142688.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-09/)

## Reflections

Another 1,000 tokens of output add USD 0.00028 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
