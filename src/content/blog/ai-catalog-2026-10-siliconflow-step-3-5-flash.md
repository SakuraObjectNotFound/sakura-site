---
title: "stepfun-ai/Step-3.5-Flash on siliconflow: the output limit record"
description: "At siliconflow rates in Models.dev on 2026-10-21, stepfun-ai/Step-3.5-Flash costs about USD 0.0011192 in base text fees for 8,192 tokens in and 1,000 out. Take a wholesale price list down to the size of a single chat."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/providers/siliconflow/models/stepfun-ai/Step-3.5-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-10-21 的 siliconflow 记录，stepfun-ai/Step-3.5-Flash 输入 8,192、输出 1,000 个 token，基础文本费约 0.0011192 美元。把价目表从批发单位换算成一次聊天。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `stepfun-ai/Step-3.5-Flash` on siliconflow. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.1 |
| output rate (USD per million tokens) | 0.3 | 0.3 |
| context limit (tokens) | 262000 | 262000 |
| output limit (tokens) | 262000 | 66000 |

[Models.dev · 2026-10-21](https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/providers/siliconflow/models/stepfun-ai/Step-3.5-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b22b74dbd7603910828a2940aa7462b36de71e31) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/models/stepfun/step-3.5-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0011192**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

At the previous rates, the same request would cost USD 0.0011192.

[This month in AI](/ai/month/2026-10/)

## Reflections

At the recorded rates for `siliconflow / stepfun-ai/Step-3.5-Flash`, 100 original requests cost USD 0.11192. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.078056. That is USD 0.033864 less.

## A question to consider

For 110 calls to `siliconflow / stepfun-ai/Step-3.5-Flash` with 4,096 input tokens each and a budget of USD 0.11192, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
