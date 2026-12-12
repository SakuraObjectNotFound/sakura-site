---
title: "tencent/Hy4 on huggingface: the input rate record"
description: "The 2026-11-28 catalog entry for tencent/Hy4 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.009333128."
pubDate: 2026-11-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-28", "source": "https://github.com/anomalyco/models.dev/blob/72d915fd8cbed4dec2a0060bcce3c04306825477/providers/huggingface/models/tencent/Hy4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-11-28 的 Models.dev 记录列出了 tencent/Hy4 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.009333128 美元。"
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

Another 1,000 tokens of output add USD 0.002501 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.09333128. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
