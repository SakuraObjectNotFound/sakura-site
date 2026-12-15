---
title: "gpt-5.6-luna on openai: the input rate record"
description: "Before editing for brevity, check which side costs more per token. At openai rates in Models.dev on 2026-07-31, gpt-5.6-luna costs about USD 0.0028384 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9b6e58f1e296f12af4d06a04bb216dcf73baba5a/providers/openai/models/gpt-5.6-luna.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "省字之前，先查查哪一边的字更贵。按 Models.dev 2026-07-31 的 openai 记录，gpt-5.6-luna 输入 8,192、输出 1,000 个 token，基础文本费约 0.0028384 美元。"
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
