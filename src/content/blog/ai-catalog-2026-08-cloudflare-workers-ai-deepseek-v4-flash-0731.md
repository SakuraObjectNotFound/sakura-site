---
title: "@cf/deepseek-ai/deepseek-v4-flash-0731 on cloudflare-workers-ai: the context limit record"
description: "One exchange, two price tags. Give each a line on the receipt. Price 8,192 input and 1,000 output tokens for @cf/deepseek-ai/deepseek-v4-flash-0731 on cloudflare-workers-ai using the 2026-08-19 Models.dev snapshot. Base text cost comes to about USD 0.00492448."
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
summaryZh: "一问一答，两个价签，算钱得分两行。2026-08-19 的 Models.dev 给 cloudflare-workers-ai 上的 @cf/deepseek-ai/deepseek-v4-flash-0731 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00492448 美元。"
updatedDate: 2026-12-12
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

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00492448**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.44 ÷ 1,000,000 = 0.00360448` |
| Output | `1,000 × 1.32 ÷ 1,000,000 = 0.00132` |

At the previous rates, the same request would cost USD 0.00492448.

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-flash-0731`, 100 original requests cost USD 0.492448. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.3434464. That is USD 0.1490016 less.

## A question to consider

For 110 calls to `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-flash-0731` with 4,096 input tokens each and a budget of USD 0.492448, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
