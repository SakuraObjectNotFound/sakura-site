---
title: "qwen/qwen3-32b on groq: the output limit record"
description: "One exchange, two price tags. Give each a line on the receipt. At groq rates in Models.dev on 2026-04-02, qwen/qwen3-32b costs about USD 0.00296568 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "groq"]
featured: false
draft: false
summaryZh: "一问一答，两个价签，算钱得分两行。按 Models.dev 2026-04-02 的 groq 记录，qwen/qwen3-32b 输入 8,192、输出 1,000 个 token，基础文本费约 0.00296568 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen/qwen3-32b` on groq. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.29 | 0.29 |
| output rate (USD per million tokens) | 0.59 | 0.59 |
| context limit (tokens) | 131072 | 131072 |
| output limit (tokens) | 16384 | 40960 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00296568**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.29 ÷ 1,000,000 = 0.00237568` |
| Output | `1,000 × 0.59 ÷ 1,000,000 = 0.00059` |

At the previous rates, the same request would cost USD 0.00296568.

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `groq / qwen/qwen3-32b`, 100 original requests cost USD 0.296568. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.1955624. That is USD 0.1010056 less.

## A question to consider

For 110 calls to `groq / qwen/qwen3-32b` with 4,096 input tokens each and a budget of USD 0.296568, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
