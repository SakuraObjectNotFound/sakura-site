---
title: "@cf/deepseek-ai/deepseek-v4-pro-0813 on cloudflare-workers-ai: the input rate record"
description: "The output rate steals the show. Keep the input on the ledger too. At cloudflare-workers-ai rates in Models.dev on 2026-08-14, @cf/deepseek-ai/deepseek-v4-pro-0813 costs about USD 0.01477344 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-pro-0813.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "输出单价抢镜，别让输入悄悄溜出账本。按 Models.dev 2026-08-14 的 cloudflare-workers-ai 记录，@cf/deepseek-ai/deepseek-v4-pro-0813 输入 8,192、输出 1,000 个 token，基础文本费约 0.01477344 美元。"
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

At the recorded rates for `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-pro-0813`, 100 original requests cost USD 1.477344. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.0303392. That is USD 0.4470048 less.

## A question to consider

For 110 calls to `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-pro-0813` with 4,096 input tokens each and a budget of USD 1.477344, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
