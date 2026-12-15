---
title: "moonshotai/Kimi-K3 on togetherai: the output rate record"
description: "Which line on the bill grows when you ask for more detail? Price 8,192 input and 1,000 output tokens for moonshotai/Kimi-K3 on togetherai using the 2026-07-27 Models.dev snapshot. Base text cost comes to about USD 0.039576."
pubDate: 2026-07-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-27", "source": "https://github.com/anomalyco/models.dev/blob/236d2dd99aa439e82dce4e375a938f1a473cf5bc/providers/togetherai/models/moonshotai/Kimi-K3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "一句“再详细点”，会让账单的哪一栏长高？2026-07-27 的 Models.dev 给 togetherai 上的 moonshotai/Kimi-K3 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.039576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `moonshotai/Kimi-K3` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 3 |
| output rate (USD per million tokens) | 15 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-07-27](https://github.com/anomalyco/models.dev/blob/236d2dd99aa439e82dce4e375a938f1a473cf5bc/providers/togetherai/models/moonshotai/Kimi-K3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/236d2dd99aa439e82dce4e375a938f1a473cf5bc) · [Model TOML](https://github.com/anomalyco/models.dev/blob/236d2dd99aa439e82dce4e375a938f1a473cf5bc/models/moonshotai/kimi-k3.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.039576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| Output | `1,000 × 15 ÷ 1,000,000 = 0.015` |

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `togetherai / moonshotai/Kimi-K3`, 100 original requests cost USD 3.9576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 3.00168. That is USD 0.95592 less.

## A question to consider

For 110 calls to `togetherai / moonshotai/Kimi-K3` with 4,096 input tokens each and a budget of USD 3.9576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
