---
title: "voxtral-small-latest on mistral: the input rate record"
description: "A good reason to dig up an old receipt. Rates have dates. Price 5,333 input and 1,000 output tokens for voxtral-small-latest on mistral using the 2026-08-02 Models.dev snapshot. Base text cost comes to about USD 0.0008333."
pubDate: 2026-08-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-02", "source": "https://github.com/anomalyco/models.dev/blob/44fecad3ace80862e634faeed501c71159a7d182/providers/mistral/models/voxtral-small-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "这次翻旧账有个好理由，费率得看日期。2026-08-02 的 Models.dev 给 mistral 上的 voxtral-small-latest 记了价。拿 5,333 个输入和 1,000 个输出 token 试算，基础文本费约 0.0008333 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `voxtral-small-latest` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.1 |
| output rate (USD per million tokens) | 0.3 |
| context limit (tokens) | 32000 |
| output limit (tokens) | 32000 |

[Models.dev · 2026-08-02](https://github.com/anomalyco/models.dev/blob/44fecad3ace80862e634faeed501c71159a7d182/providers/mistral/models/voxtral-small-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/44fecad3ace80862e634faeed501c71159a7d182)

## Cost of a single request

For 5,333 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0008333**.

| Text charge | Calculation in USD |
|---|---|
| Input | `5,333 × 0.1 ÷ 1,000,000 = 0.0005333` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

[This month in AI](/ai/month/2026-08/)

## Reflections

At the recorded rates for `mistral / voxtral-small-latest`, 100 original requests cost USD 0.08333. With 2,666 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.062326. That is USD 0.021004 less.

## A question to consider

For 110 calls to `mistral / voxtral-small-latest` with 2,666 input tokens each and a budget of USD 0.08333, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
