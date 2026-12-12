---
title: "@cf/deepseek-ai/deepseek-v4-pro-0813 on cloudflare-workers-ai: the input rate record"
description: "The 2026-08-14 catalog entry for @cf/deepseek-ai/deepseek-v4-pro-0813 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.01477344."
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-pro-0813.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "2026-08-14 的 Models.dev 记录列出了 @cf/deepseek-ai/deepseek-v4-pro-0813 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.01477344 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `@cf/deepseek-ai/deepseek-v4-pro-0813` on cloudflare-workers-ai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.32 |
| output rate (USD per million tokens) | 3.96 |
| context limit (tokens) | 1048576 |
| output limit (tokens) | 1048576 |

[Models.dev · 2026-08-14](https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-pro-0813.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1f3b0475c9740e95d83eecabba19a4bd72f9fb65) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/models/deepseek/deepseek-v4-pro-0813.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.01477344**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.32 ÷ 1,000,000 = 0.01081344` |
| Output | `1,000 × 3.96 ÷ 1,000,000 = 0.00396` |

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.00396 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

At these rates, ten full retries per 100 requests add USD 0.1477344. Would halving every input cover those retries if output lengths stayed the same? Compare 100 original requests with 110 shorter ones in the calculator.
