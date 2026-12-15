---
title: "Qwen/Qwen3.8-2.4T-A95B on huggingface: the input rate record"
description: "Print a dated receipt for a sample conversation. At huggingface rates in Models.dev on 2026-08-19, Qwen/Qwen3.8-2.4T-A95B costs about USD 0.02673 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/huggingface/models/Qwen/Qwen3.8-2.4T-A95B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "给这次对话打一张带日期的小票。按 Models.dev 2026-08-19 的 huggingface 记录，Qwen/Qwen3.8-2.4T-A95B 输入 8,192、输出 1,000 个 token，基础文本费约 0.02673 美元。"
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

At the recorded rates for `huggingface / Qwen/Qwen3.8-2.4T-A95B`, 100 original requests cost USD 2.673. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.8139. That is USD 0.8591 less.

## A question to consider

For 110 calls to `huggingface / Qwen/Qwen3.8-2.4T-A95B` with 4,096 input tokens each and a budget of USD 2.673, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
