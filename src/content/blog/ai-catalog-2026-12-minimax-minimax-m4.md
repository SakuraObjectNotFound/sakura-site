---
title: "MiniMax-M4 on minimax: the output rate record"
description: "Price 8,192 input and 1,000 output tokens for MiniMax-M4 on minimax using the 2026-12-03 Models.dev snapshot. Base text cost comes to about USD 0.0096536. The model takes the question. The calculator takes the check."
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/providers/minimax/models/MiniMax-M4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
summaryZh: "2026-12-03 的 Models.dev 给 minimax 上的 MiniMax-M4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0096536 美元。模型负责接话，这次请计算器负责接账单。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `MiniMax-M4` on minimax. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | This record |
|---|---|
| input rate (USD per million tokens) | 0.8 |
| output rate (USD per million tokens) | 3.1 |
| context limit (tokens) | 1000000 |
| output limit (tokens) | 262144 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/providers/minimax/models/MiniMax-M4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1da6250c78f3fbc542cae61b172ae63a33dde397) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/models/minimax/MiniMax-M4.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0096536**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.8 ÷ 1,000,000 = 0.0065536` |
| Output | `1,000 × 3.1 ÷ 1,000,000 = 0.0031` |

[This month in AI](/ai/month/2026-12/)

## Reflections

At the recorded rates for `minimax / MiniMax-M4`, 100 original requests cost USD 0.96536. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.701448. That is USD 0.263912 less.

## A question to consider

For 110 calls to `minimax / MiniMax-M4` with 4,096 input tokens each and a budget of USD 0.96536, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
