---
title: "step-5 on stepfun: the input rate record"
description: "The 2026-11-30 catalog entry for step-5 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.01160636256."
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://github.com/anomalyco/models.dev/blob/90aa82e0c1dd0993db17f93b663fba09eca72d64/providers/stepfun/models/step-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "stepfun"]
featured: false
draft: false
summaryZh: "2026-11-30 的 Models.dev 记录列出了 step-5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.01160636256 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `step-5` on stepfun. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.05043 |
| output rate (USD per million tokens) | 3.00124 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-11-30](https://github.com/anomalyco/models.dev/blob/90aa82e0c1dd0993db17f93b663fba09eca72d64/providers/stepfun/models/step-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/90aa82e0c1dd0993db17f93b663fba09eca72d64) · [Model TOML](https://github.com/anomalyco/models.dev/blob/90aa82e0c1dd0993db17f93b663fba09eca72d64/models/stepfun/step-5.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.01160636256**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.05043 ÷ 1,000,000 = 0.00860512256` |
| Output | `1,000 × 3.00124 ÷ 1,000,000 = 0.00300124` |

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `stepfun / step-5`, 100 original requests cost USD 1.160636256. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.8034181408. That is USD 0.3572181152 less.

## A question to consider

For 110 calls to `stepfun / step-5` with 4,096 input tokens each and a budget of USD 1.160636256, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
