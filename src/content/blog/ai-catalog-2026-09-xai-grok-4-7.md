---
title: "grok-4.7 on xai: the input rate record"
description: "The 2026-09-21 catalog entry for grok-4.7 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.022384."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
summaryZh: "2026-09-21 的 Models.dev 记录列出了 grok-4.7 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.022384 美元。"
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
