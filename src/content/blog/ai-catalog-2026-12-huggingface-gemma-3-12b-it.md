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

Another 1,000 tokens of output add USD 0.00015 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.005596. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
