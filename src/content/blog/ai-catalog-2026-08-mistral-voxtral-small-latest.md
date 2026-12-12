---
title: "voxtral-small-latest on mistral: the input rate record"
description: "The 2026-08-02 catalog entry for voxtral-small-latest records text rates and token limits. At 5,333 input and 1,000 output tokens, the base text charge works out to USD 0.0008333."
pubDate: 2026-08-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-02", "source": "https://github.com/anomalyco/models.dev/blob/44fecad3ace80862e634faeed501c71159a7d182/providers/mistral/models/voxtral-small-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
summaryZh: "2026-08-02 的 Models.dev 记录列出了 voxtral-small-latest 的文本费率和长度上限。按 5,333 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0008333 美元。"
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

This estimate uses the rates in the linked snapshot. Account for tools, caching and volume tiers separately.

[This month in AI](/ai/month/2026-08/)

## Reflections

Another 1,000 tokens of output add USD 0.0003 at these rates. For summaries I would measure how much output a reader actually needs.

## A question to consider

If input volume rises to 10,666 tokens and output stays fixed, which charge changes?
