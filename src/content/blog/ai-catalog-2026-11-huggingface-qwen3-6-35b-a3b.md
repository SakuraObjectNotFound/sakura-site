---
title: "Qwen/Qwen3.6-35B-A3B on huggingface: the input rate record"
description: "Line up the zeroes to price a single call. At huggingface rates in Models.dev on 2026-11-30, Qwen/Qwen3.6-35B-A3B costs about USD 0.001790888 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-11-30 的 huggingface 记录，Qwen/Qwen3.6-35B-A3B 输入 8,192、输出 1,000 个 token，基础文本费约 0.001790888 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen3.6-35B-A3B` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.114 |
| output rate (USD per million tokens) | 0.89 | 0.857 |
| context limit (tokens) | 262144 | 262144 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-30](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c271f495083ed820f92b98fc24c7bd85aca661ba) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/models/alibaba/qwen3.6-35b-a3b.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.001790888**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.114 ÷ 1,000,000 = 0.000933888` |
| Output | `1,000 × 0.857 ÷ 1,000,000 = 0.000857` |

At the previous rates, the same request would cost USD 0.0017092.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `huggingface / Qwen/Qwen3.6-35B-A3B`, 100 original requests cost USD 0.1790888. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.14563384. That is USD 0.03345496 less.

## A question to consider

For 110 calls to `huggingface / Qwen/Qwen3.6-35B-A3B` with 4,096 input tokens each and a budget of USD 0.1790888, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
