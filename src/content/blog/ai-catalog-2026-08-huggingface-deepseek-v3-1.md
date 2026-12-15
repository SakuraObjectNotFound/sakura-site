---
title: "deepseek-ai/DeepSeek-V3.1 on huggingface: the output rate record"
description: "At huggingface rates in Models.dev on 2026-08-06, deepseek-ai/DeepSeek-V3.1 costs about USD 0.00321184 in base text fees for 8,192 tokens in and 1,000 out. The model takes the question. The calculator takes the check."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://github.com/anomalyco/models.dev/blob/0b3c410a0186c01da5d875e85a41815b17483655/providers/huggingface/models/deepseek-ai/DeepSeek-V3.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-08-06 的 huggingface 记录，deepseek-ai/DeepSeek-V3.1 输入 8,192、输出 1,000 个 token，基础文本费约 0.00321184 美元。模型负责接话，这次请计算器负责接账单。"
updatedDate: 2026-12-12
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

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00321184**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.27 ÷ 1,000,000 = 0.00221184` |
| Output | `1,000 × 1 ÷ 1,000,000 = 0.001` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `huggingface / deepseek-ai/DeepSeek-V3.1`, 100 original requests cost USD 0.321184. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2316512. That is USD 0.0895328 less.

## A question to consider

For 110 calls to `huggingface / deepseek-ai/DeepSeek-V3.1` with 4,096 input tokens each and a budget of USD 0.321184, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
