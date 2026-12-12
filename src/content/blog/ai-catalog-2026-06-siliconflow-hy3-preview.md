---
title: "tencent/Hy3-preview on siliconflow: the output rate record"
description: "The 2026-06-18 catalog entry for tencent/Hy3-preview records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.000800672."
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/providers/siliconflow/models/tencent/Hy3-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "2026-06-18 的 Models.dev 记录列出了 tencent/Hy3-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.000800672 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `tencent/Hy3-preview` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.066 |
| output rate (USD per million tokens) | 0.26 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-18](https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/providers/siliconflow/models/tencent/Hy3-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/models/tencent/hy3-preview.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.000800672**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.066 ÷ 1,000,000 = 0.000540672` |
| Output | `1,000 × 0.26 ÷ 1,000,000 = 0.00026` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `siliconflow / tencent/Hy3-preview`, 100 original requests cost USD 0.0800672. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.05833696. That is USD 0.02173024 less.

## A question to consider

For 110 calls to `siliconflow / tencent/Hy3-preview` with 4,096 input tokens each and a budget of USD 0.0800672, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
