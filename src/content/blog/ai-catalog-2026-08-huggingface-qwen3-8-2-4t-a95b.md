---
title: "Qwen/Qwen3.8-2.4T-A95B on huggingface: the input rate record"
description: "The 2026-08-19 catalog entry for Qwen/Qwen3.8-2.4T-A95B records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.02673."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/huggingface/models/Qwen/Qwen3.8-2.4T-A95B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-08-19 的 Models.dev 记录列出了 Qwen/Qwen3.8-2.4T-A95B 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.02673 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen3.8-2.4T-A95B` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2.5 |
| output rate (USD per million tokens) | 6.25 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/huggingface/models/Qwen/Qwen3.8-2.4T-A95B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/models/alibaba/qwen3.8-2.4t-a95b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.02673**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.5 ÷ 1,000,000 = 0.02048` |
| Output | `1,000 × 6.25 ÷ 1,000,000 = 0.00625` |

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.00625 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.2673. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
