---
title: "voxtral-small-2507 on mistral: the output rate record"
description: "The 2026-11-29 catalog entry for voxtral-small-2507 records text rates and token limits. At 5,461 input and 1,000 output tokens, the base text charge works out to USD 0.0008461."
pubDate: 2026-11-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-29", "source": "https://github.com/anomalyco/models.dev/blob/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332/providers/mistral/models/voxtral-small-2507.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-11-29 的 Models.dev 记录列出了 voxtral-small-2507 的文本费率和长度上限。按 5,461 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0008461 美元。"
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

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

At the previous rates, the same request would cost USD 0.0009461.

[This month in AI](/ai/month/2026-11/)

## Reflections

Another 1,000 tokens of output add USD 0.0003 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 10,922 tokens and output stays fixed, which charge changes?
