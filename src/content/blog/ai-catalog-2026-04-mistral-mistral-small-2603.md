---
title: "mistral-small-2603 on mistral: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for mistral-small-2603 on mistral using the 2026-04-02 Models.dev snapshot. Base text cost comes to about USD 0.0018288. Wrote a novella for a prompt? Let the calculator read it first."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/mistral/models/mistral-small-2603.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-04-02 的 Models.dev 给 mistral 上的 mistral-small-2603 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0018288 美元。提示词写成小论文，先让计算器读一遍。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `mistral-small-2603` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.15 |
| output rate (USD per million tokens) | 0.6 |
| context limit (tokens) | 256000 |
| output limit (tokens) | 256000 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/mistral/models/mistral-small-2603.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0018288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.6 ÷ 1,000,000 = 0.0006` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `mistral / mistral-small-2603`, 100 original requests cost USD 0.18288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.133584. That is USD 0.049296 less.

## A question to consider

For 110 calls to `mistral / mistral-small-2603` with 4,096 input tokens each and a budget of USD 0.18288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
