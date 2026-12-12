---
title: "Amazon-FMR/Ergo on huggingface: the output rate record"
description: "The 2026-12-11 catalog entry for Amazon-FMR/Ergo records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0089536."
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://github.com/anomalyco/models.dev/blob/5851ee6c7c0eafa71e82a33b8c47f4d281156138/providers/huggingface/models/Amazon-FMR/Ergo.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-12-11 的 Models.dev 记录列出了 Amazon-FMR/Ergo 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0089536 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Amazon-FMR/Ergo` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.8 | 0.8 |
| output rate (USD per million tokens) | 2.5 | 2.4 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-12-11](https://github.com/anomalyco/models.dev/blob/5851ee6c7c0eafa71e82a33b8c47f4d281156138/providers/huggingface/models/Amazon-FMR/Ergo.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5851ee6c7c0eafa71e82a33b8c47f4d281156138) · [Model TOML](https://github.com/anomalyco/models.dev/blob/5851ee6c7c0eafa71e82a33b8c47f4d281156138/models/amazon/ergo-1.0.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0089536**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.8 ÷ 1,000,000 = 0.0065536` |
| Output | `1,000 × 2.4 ÷ 1,000,000 = 0.0024` |

At the previous rates, the same request would cost USD 0.0090536.

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `huggingface / Amazon-FMR/Ergo`, 100 original requests cost USD 0.89536. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.624448. That is USD 0.270912 less.

## A question to consider

For 110 calls to `huggingface / Amazon-FMR/Ergo` with 4,096 input tokens each and a budget of USD 0.89536, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
