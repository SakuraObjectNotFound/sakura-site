---
title: "zai-glm-5-3 on mistral: the output rate record"
description: "The 2026-09-18 catalog entry for zai-glm-5-3 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0158688."
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/providers/mistral/models/zai-glm-5-3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-09-18 的 Models.dev 记录列出了 zai-glm-5-3 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `zai-glm-5-3` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.4 |
| output rate (USD per million tokens) | 4.4 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-09-18](https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/providers/mistral/models/zai-glm-5-3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c314cc4074d459d56b499d91bec094ecb9847c1a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/models/zhipuai/glm-5.3.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0158688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| Output | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `mistral / zai-glm-5-3`, 100 original requests cost USD 1.58688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.114784. That is USD 0.472096 less.

## A question to consider

For 110 calls to `mistral / zai-glm-5-3` with 4,096 input tokens each and a budget of USD 1.58688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
