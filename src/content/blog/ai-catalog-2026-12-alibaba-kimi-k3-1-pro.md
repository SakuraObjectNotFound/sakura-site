---
title: "kimi-k3.1-pro on alibaba: the input rate record"
description: "The 2026-12-08 catalog entry for kimi-k3.1-pro records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.024659704."
pubDate: 2026-12-09
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-08", "source": "https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/providers/alibaba/models/kimi-k3.1-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-12-08 的 Models.dev 记录列出了 kimi-k3.1-pro 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.024659704 美元。"
---

## Read the versioned record

This entry concerns model ID `kimi-k3.1-pro` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2 | 1.837 |
| output rate (USD per million tokens) | 10 | 9.611 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 1048576 | 1048576 |

[Models.dev · 2026-12-08](https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/providers/alibaba/models/kimi-k3.1-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e5af8ef3cf145255caa1af10db44fc5cf8215f96) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e5af8ef3cf145255caa1af10db44fc5cf8215f96/models/moonshotai/kimi-k3.1-pro.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.024659704.Applying the previous rates to the same traffic gives USD 0.026384.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-12/)

## Reflections

Another 1,000 tokens of output add USD 0.009611 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 16,384 tokens and output stays fixed, which charge changes?
