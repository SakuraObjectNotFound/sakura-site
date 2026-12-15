---
title: "zai-org/GLM-5.2 on togetherai: the output rate record"
description: "Line up the zeroes to price a single call. At togetherai rates in Models.dev on 2026-06-26, zai-org/GLM-5.2 costs about USD 0.0158688 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/providers/togetherai/models/zai-org/GLM-5.2.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-06-26 的 togetherai 记录，zai-org/GLM-5.2 输入 8,192、输出 1,000 个 token，基础文本费约 0.0158688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `zai-org/GLM-5.2` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.4 |
| output rate (USD per million tokens) | 4.4 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 164000 |

[Models.dev · 2026-06-26](https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/providers/togetherai/models/zai-org/GLM-5.2.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4f6ec245022a3af781310dcf6c29e033e0578bae) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/models/zhipuai/glm-5.2.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0158688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| Output | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `togetherai / zai-org/GLM-5.2`, 100 original requests cost USD 1.58688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.114784. That is USD 0.472096 less.

## A question to consider

For 110 calls to `togetherai / zai-org/GLM-5.2` with 4,096 input tokens each and a budget of USD 1.58688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
