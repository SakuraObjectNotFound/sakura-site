---
title: "gpt-5.6-luna on openai: the input rate record"
description: "The 2026-07-31 catalog entry for gpt-5.6-luna records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0028384."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/providers/openai/models/gpt-5.6-luna.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "2026-07-31 的 Models.dev 记录列出了 gpt-5.6-luna 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0028384 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.6-luna` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1 | 0.2 |
| output rate (USD per million tokens) | 6 | 1.2 |
| context limit (tokens) | 1050000 | 1050000 |
| output limit (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/providers/openai/models/gpt-5.6-luna.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9b6e58f1e296f12af4d06a04bb216dcf73baba5a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/models/openai/gpt-5.6-luna.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0028384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.2 ÷ 1,000,000 = 0.0016384` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

At the previous rates, the same request would cost USD 0.014192.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `openai / gpt-5.6-luna`, 100 original requests cost USD 0.28384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.222112. That is USD 0.061728 less.

## A question to consider

For 110 calls to `openai / gpt-5.6-luna` with 4,096 input tokens each and a budget of USD 0.28384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
