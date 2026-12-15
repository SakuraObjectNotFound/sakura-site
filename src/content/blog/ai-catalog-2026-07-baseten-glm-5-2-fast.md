---
title: "zai-org/GLM-5.2-Fast on baseten: the output limit record"
description: "The menu quotes a million tokens. How much for one serving? Price 8,192 input and 1,000 output tokens for zai-org/GLM-5.2-Fast on baseten using the 2026-07-28 Models.dev snapshot. Base text cost comes to about USD 0.0238032."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/providers/baseten/models/zai-org/GLM-5.2-Fast.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "baseten"]
featured: false
draft: false
summaryZh: "按百万标价，问一次究竟花多少？2026-07-28 的 Models.dev 给 baseten 上的 zai-org/GLM-5.2-Fast 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0238032 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `zai-org/GLM-5.2-Fast` on baseten. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 2.1 | 2.1 |
| output rate (USD per million tokens) | 6.6 | 6.6 |
| context limit (tokens) | 524288 | 524288 |
| output limit (tokens) | 524288 | 262144 |

[Models.dev · 2026-07-28](https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/providers/baseten/models/zai-org/GLM-5.2-Fast.toml) · [Git](https://github.com/anomalyco/models.dev/commit/efb5d8ea0dc0904edd1f1f113348bb07774a2e79) · [Model TOML](https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/models/zhipuai/glm-5.2.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0238032**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.1 ÷ 1,000,000 = 0.0172032` |
| Output | `1,000 × 6.6 ÷ 1,000,000 = 0.0066` |

At the previous rates, the same request would cost USD 0.0238032.

[This month in AI](/ai/month/2026-07/)

## Reflections

At the recorded rates for `baseten / zai-org/GLM-5.2-Fast`, 100 original requests cost USD 2.38032. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.672176. That is USD 0.708144 less.

## A question to consider

For 110 calls to `baseten / zai-org/GLM-5.2-Fast` with 4,096 input tokens each and a budget of USD 2.38032, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
