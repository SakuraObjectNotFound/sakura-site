---
title: "qwen3.5-omni-plus on alibaba: the output rate record"
description: "How many guests live after the decimal point? At alibaba rates in Models.dev on 2026-12-01, qwen3.5-omni-plus costs about USD 0.0197688 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/providers/alibaba/models/qwen3.5-omni-plus.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？按 Models.dev 2026-12-01 的 alibaba 记录，qwen3.5-omni-plus 输入 8,192、输出 1,000 个 token，基础文本费约 0.0197688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen3.5-omni-plus` on alibaba. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.4 |
| output rate (USD per million tokens) | 8.3 |
| context limit (tokens) | 262144 |
| output limit (tokens) | 65536 |

[Models.dev · 2026-12-01](https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/providers/alibaba/models/qwen3.5-omni-plus.toml) · [Git](https://github.com/anomalyco/models.dev/commit/3df33489edb1f3b6e820fb155d24961953dd5ed4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/3df33489edb1f3b6e820fb155d24961953dd5ed4/models/alibaba/qwen3.5-omni-plus.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0197688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| Output | `1,000 × 8.3 ÷ 1,000,000 = 0.0083` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `alibaba / qwen3.5-omni-plus`, 100 original requests cost USD 1.97688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.543784. That is USD 0.433096 less.

## A question to consider

For 110 calls to `alibaba / qwen3.5-omni-plus` with 4,096 input tokens each and a budget of USD 1.97688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
