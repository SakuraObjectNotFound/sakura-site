---
title: "@cf/deepseek-ai/deepseek-v4-flash-0731 on cloudflare-workers-ai: the context limit record"
description: "The 2026-08-19 catalog entry for @cf/deepseek-ai/deepseek-v4-flash-0731 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00492448."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "2026-08-19 的 Models.dev 记录列出了 @cf/deepseek-ai/deepseek-v4-flash-0731 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00492448 美元。"
---

## Read the versioned record

This entry concerns model ID `@cf/deepseek-ai/deepseek-v4-flash-0731` on cloudflare-workers-ai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.44 | 0.44 |
| output rate (USD per million tokens) | 1.32 | 1.32 |
| context limit (tokens) | 1048576 | 1310720 |
| output limit (tokens) | 1048576 | 1048576 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/models/deepseek/deepseek-v4-flash-0731.toml)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.00492448.Applying the previous rates to the same traffic gives USD 0.00492448.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-08/)

## Reflections

I would test the revised context limit of 1310720 and keep the previous boundary of 1048576 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
