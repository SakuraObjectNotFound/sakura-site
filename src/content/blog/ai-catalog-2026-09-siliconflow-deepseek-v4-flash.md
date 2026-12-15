---
title: "deepseek-ai/DeepSeek-V4-Flash on siliconflow: the input rate record"
description: "At siliconflow rates in Models.dev on 2026-09-21, deepseek-ai/DeepSeek-V4-Flash costs about USD 0.00134496 in base text fees for 8,192 tokens in and 1,000 out. A good reason to dig up an old receipt. Rates have dates."
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-09-21 的 siliconflow 记录，deepseek-ai/DeepSeek-V4-Flash 输入 8,192、输出 1,000 个 token，基础文本费约 0.00134496 美元。这次翻旧账有个好理由，费率得看日期。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-ai/DeepSeek-V4-Flash` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.14 | 0.13 |
| output rate (USD per million tokens) | 0.28 | 0.28 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 384000 | 384000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/12465a3b1719412cc202a20b1d02a5f9f61672af) · [Model TOML](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/models/deepseek/deepseek-v4-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00134496**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.13 ÷ 1,000,000 = 0.00106496` |
| Output | `1,000 × 0.28 ÷ 1,000,000 = 0.00028` |

At the previous rates, the same request would cost USD 0.00142688.

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `siliconflow / deepseek-ai/DeepSeek-V4-Flash`, 100 original requests cost USD 0.134496. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0893728. That is USD 0.0451232 less.

## A question to consider

For 110 calls to `siliconflow / deepseek-ai/DeepSeek-V4-Flash` with 4,096 input tokens each and a budget of USD 0.134496, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
