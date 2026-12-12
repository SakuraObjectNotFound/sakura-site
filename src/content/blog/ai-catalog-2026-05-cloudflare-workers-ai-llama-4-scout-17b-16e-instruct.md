---
title: "@cf/meta/llama-4-scout-17b-16e-instruct on cloudflare-workers-ai: the context limit record"
description: "The 2026-05-20 catalog entry for @cf/meta/llama-4-scout-17b-16e-instruct records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00306184."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/meta/llama-4-scout-17b-16e-instruct.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "2026-05-20 的 Models.dev 记录列出了 @cf/meta/llama-4-scout-17b-16e-instruct 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00306184 美元。"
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

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00306184.Applying the previous rates to the same traffic gives USD 0.00306184.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-05/)

## Reflections

I would test the revised context limit of 131000 and keep the previous boundary of 128000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
