---
title: "google/gemma-3-4b-it on huggingface: the input rate record"
description: "The 2026-12-11 catalog entry for google/gemma-3-4b-it records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00037768."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://github.com/anomalyco/models.dev/blob/400a19baa4425f34e3880e16ed153b30b0857406/providers/huggingface/models/google/gemma-3-4b-it.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-12-11 的 Models.dev 记录列出了 google/gemma-3-4b-it 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00037768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `google/gemma-3-4b-it` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.05 | 0.04 |
| output rate (USD per million tokens) | 0.1 | 0.05 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-12-11](https://github.com/anomalyco/models.dev/blob/400a19baa4425f34e3880e16ed153b30b0857406/providers/huggingface/models/google/gemma-3-4b-it.toml) · [Git](https://github.com/anomalyco/models.dev/commit/400a19baa4425f34e3880e16ed153b30b0857406) · [Model TOML](https://github.com/anomalyco/models.dev/blob/400a19baa4425f34e3880e16ed153b30b0857406/models/google/gemma-3-4b-it.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00037768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.04 ÷ 1,000,000 = 0.00032768` |
| Output | `1,000 × 0.05 ÷ 1,000,000 = 0.00005` |

At the previous rates, the same request would cost USD 0.0005096.

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `huggingface / google/gemma-3-4b-it`, 100 original requests cost USD 0.037768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0235224. That is USD 0.0142456 less.

## A question to consider

For 110 calls to `huggingface / google/gemma-3-4b-it` with 4,096 input tokens each and a budget of USD 0.037768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
