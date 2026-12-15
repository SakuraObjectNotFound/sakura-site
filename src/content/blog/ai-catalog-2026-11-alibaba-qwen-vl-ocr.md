---
title: "qwen-vl-ocr on alibaba: the context limit record"
description: "Price 5,682 input and 1,000 output tokens for qwen-vl-ocr on alibaba using the 2026-11-25 Models.dev snapshot. Base text cost comes to about USD 0.00055774. How much change for a stack of reading and a page of homework?"
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://github.com/anomalyco/models.dev/blob/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89/providers/alibaba/models/qwen-vl-ocr.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-11-25 的 Models.dev 给 alibaba 上的 qwen-vl-ocr 记了价。拿 5,682 个输入和 1,000 个输出 token 试算，基础文本费约 0.00055774 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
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

At the previous rates, the same request would cost USD 0.00055774.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `alibaba / qwen-vl-ocr`, 100 original requests cost USD 0.055774. With 2,841 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0394757. That is USD 0.0162983 less.

## A question to consider

For 110 calls to `alibaba / qwen-vl-ocr` with 2,841 input tokens each and a budget of USD 0.055774, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
