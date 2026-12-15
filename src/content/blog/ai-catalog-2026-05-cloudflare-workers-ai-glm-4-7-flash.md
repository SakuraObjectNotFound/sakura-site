---
title: "@cf/zai-org/glm-4.7-flash on cloudflare-workers-ai: the input rate record"
description: "Price 8,192 input and 1,000 output tokens for @cf/zai-org/glm-4.7-flash on cloudflare-workers-ai using the 2026-05-20 Models.dev snapshot. Base text cost comes to about USD 0.000895616. How many guests live after the decimal point?"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/zai-org/glm-4.7-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "2026-05-20 的 Models.dev 给 cloudflare-workers-ai 上的 @cf/zai-org/glm-4.7-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.000895616 美元。小数点后面住着几位房客？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `@cf/zai-org/glm-4.7-flash` on cloudflare-workers-ai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.06 | 0.0605 |
| output rate (USD per million tokens) | 0.4 | 0.4 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/zai-org/glm-4.7-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.000895616**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.0605 ÷ 1,000,000 = 0.000495616` |
| Output | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

At the previous rates, the same request would cost USD 0.00089152.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `cloudflare-workers-ai / @cf/zai-org/glm-4.7-flash`, 100 original requests cost USD 0.0895616. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.07125888. That is USD 0.01830272 less.

## A question to consider

For 110 calls to `cloudflare-workers-ai / @cf/zai-org/glm-4.7-flash` with 4,096 input tokens each and a budget of USD 0.0895616, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
