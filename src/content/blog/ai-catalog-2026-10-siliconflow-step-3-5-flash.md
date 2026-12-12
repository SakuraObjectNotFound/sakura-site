---
title: "stepfun-ai/Step-3.5-Flash on siliconflow: the output limit record"
description: "The 2026-10-21 catalog entry for stepfun-ai/Step-3.5-Flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0011192."
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/providers/siliconflow/models/stepfun-ai/Step-3.5-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
summaryZh: "2026-10-21 的 Models.dev 记录列出了 stepfun-ai/Step-3.5-Flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0011192 美元。"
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

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0011192.Applying the previous rates to the same traffic gives USD 0.0011192.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-10/)

## Reflections

I would test the revised output limit of 66000 and keep the previous boundary of 262000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
