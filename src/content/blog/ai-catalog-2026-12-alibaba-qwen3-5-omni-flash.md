---
title: "qwen3.5-omni-flash on alibaba: the output rate record"
description: "The 2026-12-01 catalog entry for qwen3.5-omni-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0054768."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/providers/alibaba/models/qwen3.5-omni-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "2026-12-01 的 Models.dev 记录列出了 qwen3.5-omni-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0054768 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.5-omni-flash` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.4 |
| output rate (USD per million tokens) | 2.2 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-12-01](https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/providers/alibaba/models/qwen3.5-omni-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/3df33489edb1f3b6e820fb155d24961953dd5ed4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/models/alibaba/qwen3.5-omni-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0054768**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| Output | `1,000 × 2.2 ÷ 1,000,000 = 0.0022` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `alibaba / qwen3.5-omni-flash`, 100 original requests cost USD 0.54768. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.422224. That is USD 0.125456 less.

## A question to consider

For 110 calls to `alibaba / qwen3.5-omni-flash` with 4,096 input tokens each and a budget of USD 0.54768, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
