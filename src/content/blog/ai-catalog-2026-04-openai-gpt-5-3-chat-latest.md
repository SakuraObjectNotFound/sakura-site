---
title: "gpt-5.3-chat-latest on openai: the output rate record"
description: "Wrote a novella for a prompt? Let the calculator read it first. At openai rates in Models.dev on 2026-04-02, gpt-5.3-chat-latest costs about USD 0.028336 in base text fees for 8,192 tokens in and 1,000 out."
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/openai/models/gpt-5.3-chat-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
summaryZh: "提示词写成小论文，先让计算器读一遍。按 Models.dev 2026-04-02 的 openai 记录，gpt-5.3-chat-latest 输入 8,192、输出 1,000 个 token，基础文本费约 0.028336 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gpt-5.3-chat-latest` on openai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 1.75 |
| output rate (USD per million tokens) | 14 |
| context limit (tokens) | 128000 |
| output limit (tokens) | 16384 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/openai/models/gpt-5.3-chat-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.028336**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.75 ÷ 1,000,000 = 0.014336` |
| Output | `1,000 × 14 ÷ 1,000,000 = 0.014` |

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `openai / gpt-5.3-chat-latest`, 100 original requests cost USD 2.8336. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 2.32848. That is USD 0.50512 less.

## A question to consider

For 110 calls to `openai / gpt-5.3-chat-latest` with 4,096 input tokens each and a budget of USD 2.8336, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
