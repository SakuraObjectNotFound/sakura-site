---
title: "zai-org/GLM-5.2-Fast on baseten: the output limit record"
description: "The 2026-07-28 catalog entry for zai-org/GLM-5.2-Fast records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0238032."
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/providers/baseten/models/zai-org/GLM-5.2-Fast.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "baseten"]
featured: false
draft: false
summaryZh: "2026-07-28 的 Models.dev 记录列出了 zai-org/GLM-5.2-Fast 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0238032 美元。"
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

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

At the previous rates, the same request would cost USD 0.0238032.

[This month in AI](/ai/month/2026-07/)

## Reflections

I would test the revised output limit of 262144 and keep the previous boundary of 524288 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
