---
title: "voxtral-small-2507 on mistral: the output rate record"
description: "At mistral rates in Models.dev on 2026-11-29, voxtral-small-2507 costs about USD 0.0008461 in base text fees for 5,461 tokens in and 1,000 out. A good reason to dig up an old receipt. Rates have dates."
pubDate: 2026-11-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-29", "source": "https://github.com/anomalyco/models.dev/blob/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332/providers/mistral/models/voxtral-small-2507.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-11-29 的 mistral 记录，voxtral-small-2507 输入 5,461、输出 1,000 个 token，基础文本费约 0.0008461 美元。这次翻旧账有个好理由，费率得看日期。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `voxtral-small-2507` on mistral. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.1 | 0.1 |
| output rate (USD per million tokens) | 0.4 | 0.3 |
| context limit (tokens) | 32768 | 32768 |
| output limit (tokens) | 32000 | 32000 |

[Models.dev · 2026-11-29](https://github.com/anomalyco/models.dev/blob/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332/providers/mistral/models/voxtral-small-2507.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332)

## Cost of a single request

For 5,461 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0008461**.

| Text charge | Calculation in USD |
|---|---|
| Input | `5,461 × 0.1 ÷ 1,000,000 = 0.0005461` |
| Output | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

At the previous rates, the same request would cost USD 0.0009461.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `mistral / voxtral-small-2507`, 100 original requests cost USD 0.08461. With 2,730 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.06303. That is USD 0.02158 less.

## A question to consider

For 110 calls to `mistral / voxtral-small-2507` with 2,730 input tokens each and a budget of USD 0.08461, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
