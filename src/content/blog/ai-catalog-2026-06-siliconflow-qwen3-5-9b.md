---
title: "Qwen/Qwen3.5-9B on siliconflow: the input rate record"
description: "At siliconflow rates in Models.dev on 2026-06-27, Qwen/Qwen3.5-9B costs about USD 0.0009692 in base text fees for 8,192 tokens in and 1,000 out. One exchange, two price tags. Give each a line on the receipt."
pubDate: 2026-06-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-27", "source": "https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-9B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-06-27 的 siliconflow 记录，Qwen/Qwen3.5-9B 输入 8,192、输出 1,000 个 token，基础文本费约 0.0009692 美元。一问一答，两个价签，算钱得分两行。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen3.5-9B` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.15 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-06-27](https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-9B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0009692**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

[This month in AI](/ai/month/2026-06/)

## Reflections

At the recorded rates for `siliconflow / Qwen/Qwen3.5-9B`, 100 original requests cost USD 0.09692. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.061556. That is USD 0.035364 less.

## A question to consider

For 110 calls to `siliconflow / Qwen/Qwen3.5-9B` with 4,096 input tokens each and a budget of USD 0.09692, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
