---
title: "solar-pro4 on upstage: the output rate record"
description: "How many guests live after the decimal point? Price 8,192 input and 1,000 output tokens for solar-pro4 on upstage using the 2026-08-06 Models.dev snapshot. Base text cost comes to about USD 0.0036576."
pubDate: 2026-08-07
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-06", "source": "https://github.com/anomalyco/models.dev/blob/f1f6a6efdaff24cb6b418eb07096c33798fff9e8/providers/upstage/models/solar-pro4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "upstage"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？2026-08-06 的 Models.dev 给 upstage 上的 solar-pro4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0036576 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `solar-pro4` on upstage. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.3 |
| output rate (USD per million tokens) | 1.2 |
| context limit (tokens) | 524288 |
| output limit (tokens) | 131072 |

[Models.dev · 2026-08-06](https://github.com/anomalyco/models.dev/blob/f1f6a6efdaff24cb6b418eb07096c33798fff9e8/providers/upstage/models/solar-pro4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f1f6a6efdaff24cb6b418eb07096c33798fff9e8)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0036576**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.3 ÷ 1,000,000 = 0.0024576` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `upstage / solar-pro4`, 100 original requests cost USD 0.36576. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.267168. That is USD 0.098592 less.

## A question to consider

For 110 calls to `upstage / solar-pro4` with 4,096 input tokens each and a budget of USD 0.36576, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
