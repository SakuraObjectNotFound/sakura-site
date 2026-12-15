---
title: "@cf/meta/llama-4-scout-17b-16e-instruct on cloudflare-workers-ai: the context limit record"
description: "Which line on the bill grows when you ask for more detail? At cloudflare-workers-ai rates in Models.dev on 2026-05-20, @cf/meta/llama-4-scout-17b-16e-instruct costs about USD 0.00306184 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/meta/llama-4-scout-17b-16e-instruct.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "一句“再详细点”，会让账单的哪一栏长高？按 Models.dev 2026-05-20 的 cloudflare-workers-ai 记录，@cf/meta/llama-4-scout-17b-16e-instruct 输入 8,192、输出 1,000 个 token，基础文本费约 0.00306184 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `@cf/meta/llama-4-scout-17b-16e-instruct` on cloudflare-workers-ai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.27 | 0.27 |
| output rate (USD per million tokens) | 0.85 | 0.85 |
| context limit (tokens) | 128000 | 131000 |
| output limit (tokens) | 16384 | 16384 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/meta/llama-4-scout-17b-16e-instruct.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00306184**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.27 ÷ 1,000,000 = 0.00221184` |
| Output | `1,000 × 0.85 ÷ 1,000,000 = 0.00085` |

At the previous rates, the same request would cost USD 0.00306184.

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `cloudflare-workers-ai / @cf/meta/llama-4-scout-17b-16e-instruct`, 100 original requests cost USD 0.306184. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2151512. That is USD 0.0910328 less.

## A question to consider

For 110 calls to `cloudflare-workers-ai / @cf/meta/llama-4-scout-17b-16e-instruct` with 4,096 input tokens each and a budget of USD 0.306184, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
