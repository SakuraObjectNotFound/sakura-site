---
title: "qwen3.7-max on alibaba: the input rate record"
description: "At alibaba rates in Models.dev on 2026-05-21, qwen3.7-max costs about USD 0.02798 in base text fees for 8,192 tokens in and 1,000 out. How much change for a stack of reading and a page of homework?"
pubDate: 2026-05-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-21", "source": "https://github.com/anomalyco/models.dev/blob/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362/providers/alibaba/models/qwen3.7-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-05-21 的 alibaba 记录，qwen3.7-max 输入 8,192、输出 1,000 个 token，基础文本费约 0.02798 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.7-max` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 2.5 |
| output rate (USD per million tokens) | 7.5 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-05-21](https://github.com/anomalyco/models.dev/blob/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362/providers/alibaba/models/qwen3.7-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1ab2ff81634d1f29e7a1a9149ac58b03d6a59362)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.02798**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 2.5 ÷ 1,000,000 = 0.02048` |
| Output | `1,000 × 7.5 ÷ 1,000,000 = 0.0075` |

[This month in AI](/ai/month/2026-05/)

## Reflections

At the recorded rates for `alibaba / qwen3.7-max`, 100 original requests cost USD 2.798. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.9514. That is USD 0.8466 less.

## A question to consider

For 110 calls to `alibaba / qwen3.7-max` with 4,096 input tokens each and a budget of USD 2.798, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
