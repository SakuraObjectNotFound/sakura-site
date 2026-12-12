---
title: "qwen-vl-ocr on alibaba: the context limit record"
description: "The 2026-11-25 catalog entry for qwen-vl-ocr records text rates and token limits. At 5,682 input and 1,000 output tokens, the base text charge works out to USD 0.00055774."
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://github.com/anomalyco/models.dev/blob/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89/providers/alibaba/models/qwen-vl-ocr.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-11-25 的 Models.dev 记录列出了 qwen-vl-ocr 的文本费率和长度上限。按 5,682 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00055774 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen-vl-ocr` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.07 | 0.07 |
| output rate (USD per million tokens) | 0.16 | 0.16 |
| context limit (tokens) | 34096 | 38192 |
| output limit (tokens) | 4096 | 8192 |

[Models.dev · 2026-11-25](https://github.com/anomalyco/models.dev/blob/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89/providers/alibaba/models/qwen-vl-ocr.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89)

## Cost of a single request

For 5,682 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00055774**.

| Text charge | Calculation in USD |
|---|---|
| Input | `5,682 × 0.07 ÷ 1,000,000 = 0.00039774` |
| Output | `1,000 × 0.16 ÷ 1,000,000 = 0.00016` |

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

At the previous rates, the same request would cost USD 0.00055774.

[This month in AI](/ai/month/2026-11/)

## Reflections

I would test the revised context limit of 38192 and keep the previous boundary of 34096 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
