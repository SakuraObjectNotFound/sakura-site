---
title: "zai-org/GLM-5.2 on togetherai: the output rate record"
description: "The 2026-06-26 catalog entry for zai-org/GLM-5.2 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0158688."
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/providers/togetherai/models/zai-org/GLM-5.2.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-06-26 的 Models.dev 记录列出了 zai-org/GLM-5.2 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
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
