---
title: "@cf/qwen/qwq-32b on cloudflare-workers-ai: the input rate record"
description: "The 2026-05-20 catalog entry for @cf/qwen/qwq-32b records text rates and token limits. At 4,000 input and 1,000 output tokens, the base text charge works out to USD 0.00364."
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/qwen/qwq-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "2026-05-20 的 Models.dev 记录列出了 @cf/qwen/qwq-32b 的文本费率和长度上限。按 4,000 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00364 美元。"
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

## Work through a text request

For 4,000 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00364.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-05/)

## Reflections

Another 1,000 tokens of output add USD 0.001 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 8,000 tokens and output stays fixed, which charge changes?
