---
title: "@cf/qwen/qwq-32b on cloudflare-workers-ai: the input rate record"
description: "Line up the zeroes to price a single call. Price 4,000 input and 1,000 output tokens for @cf/qwen/qwq-32b on cloudflare-workers-ai using the 2026-05-20 Models.dev snapshot. Base text cost comes to about USD 0.00364."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/qwen/qwq-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。2026-05-20 的 Models.dev 给 cloudflare-workers-ai 上的 @cf/qwen/qwq-32b 记了价。拿 4,000 个输入和 1,000 个输出 token 试算，基础文本费约 0.00364 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `@cf/qwen/qwq-32b` on cloudflare-workers-ai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.66 |
| output rate (USD per million tokens) | 1 |
| context limit (tokens) | 24000 |
| output limit (tokens) | 24000 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/qwen/qwq-32b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## Cost of a single request

For 4,000 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00364**.

| Text charge | Calculation in USD |
|---|---|
| Input | `4,000 × 0.66 ÷ 1,000,000 = 0.00264` |
| Output | `1,000 × 1 ÷ 1,000,000 = 0.001` |

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `cloudflare-workers-ai / @cf/qwen/qwq-32b`, 100 original requests cost USD 0.364. With 2,000 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2552. That is USD 0.1088 less.

## A question to consider

For 110 calls to `cloudflare-workers-ai / @cf/qwen/qwq-32b` with 2,000 input tokens each and a budget of USD 0.364, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
