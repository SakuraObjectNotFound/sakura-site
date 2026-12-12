---
title: "google/gemma-3-12b-it on huggingface: the input rate record"
description: "The 2026-12-01 catalog entry for google/gemma-3-12b-it records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0005596."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/providers/huggingface/models/google/gemma-3-12b-it.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-12-01 的 Models.dev 记录列出了 google/gemma-3-12b-it 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0005596 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `google/gemma-3-12b-it` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.35 | 0.05 |
| output rate (USD per million tokens) | 0.45 | 0.15 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-12-01](https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/providers/huggingface/models/google/gemma-3-12b-it.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/models/google/gemma-3-12b-it.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0005596**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.05 ÷ 1,000,000 = 0.0004096` |
| Output | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

At the previous rates, the same request would cost USD 0.0033172.

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `huggingface / google/gemma-3-12b-it`, 100 original requests cost USD 0.05596. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.039028. That is USD 0.016932 less.

## A question to consider

For 110 calls to `huggingface / google/gemma-3-12b-it` with 4,096 input tokens each and a budget of USD 0.05596, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
