---
title: "MiniMaxAI/MiniMax-M3.1-Flash on huggingface: the output rate record"
description: "The 2026-10-26 catalog entry for MiniMaxAI/MiniMax-M3.1-Flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0018288."
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-10-26 的 Models.dev 记录列出了 MiniMaxAI/MiniMax-M3.1-Flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0018288 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `MiniMaxAI/MiniMax-M3.1-Flash` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.15 |
| output rate (USD per million tokens) | 0.6 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 512000 |

[Models.dev · 2026-10-26](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0c7d956dbce18ce94129c784451719b8f83ed235) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/models/minimax/MiniMax-M3.1-Flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0018288**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| Output | `1,000 × 0.6 ÷ 1,000,000 = 0.0006` |

[This month in AI](/ai/month/2026-10/)

## Reflections

At the recorded rates for `huggingface / MiniMaxAI/MiniMax-M3.1-Flash`, 100 original requests cost USD 0.18288. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.133584. That is USD 0.049296 less.

## A question to consider

For 110 calls to `huggingface / MiniMaxAI/MiniMax-M3.1-Flash` with 4,096 input tokens each and a budget of USD 0.18288, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
