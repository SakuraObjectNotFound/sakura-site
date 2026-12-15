---
title: "grok-4.7 on xai: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for grok-4.7 on xai using the 2026-09-21 Models.dev snapshot. Base text cost comes to about USD 0.022384. The prompt is longer than the reply. Is it pricier too?"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "2026-09-21 的 Models.dev 给 xai 上的 grok-4.7 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.022384 美元。这份样例的输入比回答长，贵的也一定是它吗？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `grok-4.7` on xai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2 |
| output rate (USD per million tokens) | 6 |
| context limit (tokens) | 500000 |
| output limit (tokens) | 500000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ce2cb0547484fb62bee8813352123d5a6a5f550b) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/models/xai/grok-4.7.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.022384**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| Output | `1,000 × 6 ÷ 1,000,000 = 0.006` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `xai / grok-4.7`, 100 original requests cost USD 2.2384. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.56112. That is USD 0.67728 less.

## A question to consider

For 110 calls to `xai / grok-4.7` with 4,096 input tokens each and a budget of USD 2.2384, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
