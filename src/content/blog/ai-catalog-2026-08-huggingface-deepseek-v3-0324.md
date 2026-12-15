---
title: "deepseek-ai/DeepSeek-V3-0324 on huggingface: the output rate record"
description: "The prompt is longer than the reply. Is it pricier too? At huggingface rates in Models.dev on 2026-08-13, deepseek-ai/DeepSeek-V3-0324 costs about USD 0.00333184 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/providers/huggingface/models/deepseek-ai/DeepSeek-V3-0324.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "这份样例的输入比回答长，贵的也一定是它吗？按 Models.dev 2026-08-13 的 huggingface 记录，deepseek-ai/DeepSeek-V3-0324 输入 8,192、输出 1,000 个 token，基础文本费约 0.00333184 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-ai/DeepSeek-V3-0324` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.27 |
| output rate (USD per million tokens) | 1.12 |
| context limit (tokens) | 163840 |
| output limit (tokens) | 163840 |

[Models.dev · 2026-08-13](https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/providers/huggingface/models/deepseek-ai/DeepSeek-V3-0324.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e7ff2fb1626c5efb425227ba00ffd1c2137400fe) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/models/deepseek/deepseek-v3-0324.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00333184**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.27 ÷ 1,000,000 = 0.00221184` |
| Output | `1,000 × 1.12 ÷ 1,000,000 = 0.00112` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `huggingface / deepseek-ai/DeepSeek-V3-0324`, 100 original requests cost USD 0.333184. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.2448512. That is USD 0.0883328 less.

## A question to consider

For 110 calls to `huggingface / deepseek-ai/DeepSeek-V3-0324` with 4,096 input tokens each and a budget of USD 0.333184, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
