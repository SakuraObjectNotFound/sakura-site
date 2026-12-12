---
title: "zai-org/GLM-5.1 on togetherai: the context limit record"
description: "The 2026-04-10 catalog entry for zai-org/GLM-5.1 records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0158688."
pubDate: 2026-04-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-10", "source": "https://github.com/anomalyco/models.dev/blob/61573f666ae461ef18f678212a21acbf5dd32cf0/providers/togetherai/models/zai-org/GLM-5.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "2026-04-10 的 Models.dev 记录列出了 zai-org/GLM-5.1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
---

## Read the versioned record

This entry concerns model ID `zai-org/GLM-5.1` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.4 | 1.4 |
| output rate (USD per million tokens) | 4.4 | 4.4 |
| context limit (tokens) | 200000 | 202752 |
| output limit (tokens) | 131072 | 131072 |

[Models.dev · 2026-04-10](https://github.com/anomalyco/models.dev/blob/61573f666ae461ef18f678212a21acbf5dd32cf0/providers/togetherai/models/zai-org/GLM-5.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/61573f666ae461ef18f678212a21acbf5dd32cf0)

## Work through a text request

For 8,192 uncached text input tokens and 1,000 text output tokens, scale each rate by one million and add the charges. The result is USD 0.0158688.Applying the previous rates to the same traffic gives USD 0.0158688.This example counts the two base text charges. Tool calls, caching and tiered rates need their own line items.

[This month in AI](/ai/month/2026-04/)

## Reflections

I would test the revised context limit of 202752 and keep the previous boundary of 200000 as a regression case.

## A question to consider

Which request in your logs came closest to the revised boundary?
