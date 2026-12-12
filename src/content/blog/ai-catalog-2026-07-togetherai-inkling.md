---
title: "thinkingmachines/Inkling on togetherai: the output rate record"
description: "The 2026-07-17 catalog entry for thinkingmachines/Inkling records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.012242."
pubDate: 2026-07-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-17", "source": "https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/providers/togetherai/models/thinkingmachines/Inkling.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-07-17 的 Models.dev 记录列出了 thinkingmachines/Inkling 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.012242 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `thinkingmachines/Inkling` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1 |
| output rate (USD per million tokens) | 4.05 |
| context limit (tokens) | 524288 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-07-17](https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/providers/togetherai/models/thinkingmachines/Inkling.toml) · [Git](https://github.com/anomalyco/models.dev/commit/35709398f33189b70a83f2278738780648b7a85e) · [Model TOML](https://github.com/anomalyco/models.dev/blob/35709398f33189b70a83f2278738780648b7a85e/models/thinkingmachines/inkling.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.012242**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1 ÷ 1,000,000 = 0.008192` |
| Output | `1,000 × 4.05 ÷ 1,000,000 = 0.00405` |

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `togetherai / thinkingmachines/Inkling`, 100 original requests cost USD 1.2242. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.89606. That is USD 0.32814 less.

## A question to consider

For 110 calls to `togetherai / thinkingmachines/Inkling` with 4,096 input tokens each and a budget of USD 1.2242, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
