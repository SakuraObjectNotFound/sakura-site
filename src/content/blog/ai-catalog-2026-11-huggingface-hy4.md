---
title: "tencent/Hy4 on huggingface: the input rate record"
description: "The model takes the question. The calculator takes the check. Price 8,192 input and 1,000 output tokens for tencent/Hy4 on huggingface using the 2026-11-28 Models.dev snapshot. Base text cost comes to about USD 0.009333128."
pubDate: 2026-11-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-28", "source": "https://github.com/anomalyco/models.dev/blob/72d915fd8cbed4dec2a0060bcce3c04306825477/providers/huggingface/models/tencent/Hy4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "模型负责接话，这次请计算器负责接账单。2026-11-28 的 Models.dev 给 huggingface 上的 tencent/Hy4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.009333128 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `tencent/Hy4` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.7089 | 0.834 |
| output rate (USD per million tokens) | 2.12585 | 2.501 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-28](https://github.com/anomalyco/models.dev/blob/72d915fd8cbed4dec2a0060bcce3c04306825477/providers/huggingface/models/tencent/Hy4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/72d915fd8cbed4dec2a0060bcce3c04306825477) · [Model TOML](https://github.com/anomalyco/models.dev/blob/72d915fd8cbed4dec2a0060bcce3c04306825477/models/tencent/hy4.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.009333128**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.834 ÷ 1,000,000 = 0.006832128` |
| Output | `1,000 × 2.501 ÷ 1,000,000 = 0.002501` |

At the previous rates, the same request would cost USD 0.0079331588.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `huggingface / tencent/Hy4`, 100 original requests cost USD 0.9333128. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.65087704. That is USD 0.28243576 less.

## A question to consider

For 110 calls to `huggingface / tencent/Hy4` with 4,096 input tokens each and a budget of USD 0.9333128, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
