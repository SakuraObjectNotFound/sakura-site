---
title: "meta-llama/Llama-3.3-70B-Instruct-Turbo on togetherai: the input rate record"
description: "The 2026-07-02 catalog entry for meta-llama/Llama-3.3-70B-Instruct-Turbo records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00955968."
pubDate: 2026-07-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-02", "source": "https://github.com/anomalyco/models.dev/blob/0c2bad5551c2042230ee69badc0357d24e7eaab8/providers/togetherai/models/meta-llama/Llama-3.3-70B-Instruct-Turbo.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-07-02 的 Models.dev 记录列出了 meta-llama/Llama-3.3-70B-Instruct-Turbo 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00955968 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `meta-llama/Llama-3.3-70B-Instruct-Turbo` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.88 | 1.04 |
| output rate (USD per million tokens) | 0.88 | 1.04 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-07-02](https://github.com/anomalyco/models.dev/blob/0c2bad5551c2042230ee69badc0357d24e7eaab8/providers/togetherai/models/meta-llama/Llama-3.3-70B-Instruct-Turbo.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0c2bad5551c2042230ee69badc0357d24e7eaab8)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00955968**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.04 ÷ 1,000,000 = 0.00851968` |
| Output | `1,000 × 1.04 ÷ 1,000,000 = 0.00104` |

At the previous rates, the same request would cost USD 0.00808896.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `togetherai / meta-llama/Llama-3.3-70B-Instruct-Turbo`, 100 original requests cost USD 0.955968. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.5829824. That is USD 0.3729856 less.

## A question to consider

For 110 calls to `togetherai / meta-llama/Llama-3.3-70B-Instruct-Turbo` with 4,096 input tokens each and a budget of USD 0.955968, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
