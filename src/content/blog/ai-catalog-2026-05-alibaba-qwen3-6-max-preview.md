---
title: "qwen3.6-max-preview on alibaba: the output rate record"
description: "The 2026-05-03 catalog entry for qwen3.6-max-preview records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0184496."
pubDate: 2026-05-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-03", "source": "https://github.com/anomalyco/models.dev/blob/8c4d9f4696b759116d1ba920ed67fb4b96a0d495/providers/alibaba/models/qwen3.6-max-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-05-03 的 Models.dev 记录列出了 qwen3.6-max-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0184496 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.6-max-preview` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.3 |
| output rate (USD per million tokens) | 7.8 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-05-03](https://github.com/anomalyco/models.dev/blob/8c4d9f4696b759116d1ba920ed67fb4b96a0d495/providers/alibaba/models/qwen3.6-max-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8c4d9f4696b759116d1ba920ed67fb4b96a0d495)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0184496**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.3 ÷ 1,000,000 = 0.0106496` |
| Output | `1,000 × 7.8 ÷ 1,000,000 = 0.0078` |

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `alibaba / qwen3.6-max-preview`, 100 original requests cost USD 1.84496. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.443728. That is USD 0.401232 less.

## A question to consider

For 110 calls to `alibaba / qwen3.6-max-preview` with 4,096 input tokens each and a budget of USD 1.84496, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
