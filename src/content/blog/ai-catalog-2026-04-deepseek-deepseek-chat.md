---
title: "deepseek-chat on deepseek: the input rate record"
description: "How many guests live after the decimal point? Price 8,192 input and 1,000 output tokens for deepseek-chat on deepseek using the 2026-04-25 Models.dev snapshot. Base text cost comes to about USD 0.00142688."
pubDate: 2026-04-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-25", "source": "https://github.com/anomalyco/models.dev/blob/f458b199942e7b5f565a14ce9455faf1d07146ad/providers/deepseek/models/deepseek-chat.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "小数点后面住着几位房客？2026-04-25 的 Models.dev 给 deepseek 上的 deepseek-chat 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00142688 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `deepseek-chat` on deepseek. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.28 | 0.14 |
| output rate (USD per million tokens) | 0.42 | 0.28 |
| context limit (tokens) | 131072 | 1000000 |
| output limit (tokens) | 8192 | 384000 |

[Models.dev · 2026-04-25](https://github.com/anomalyco/models.dev/blob/f458b199942e7b5f565a14ce9455faf1d07146ad/providers/deepseek/models/deepseek-chat.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f458b199942e7b5f565a14ce9455faf1d07146ad)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.00142688**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.14 ÷ 1,000,000 = 0.00114688` |
| Output | `1,000 × 0.28 ÷ 1,000,000 = 0.00028` |

At the previous rates, the same request would cost USD 0.00271376.

[This month in AI](/ai/month/2026-04/)

## Reflections

At the recorded rates for `deepseek / deepseek-chat`, 100 original requests cost USD 0.142688. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.0938784. That is USD 0.0488096 less.

## A question to consider

For 110 calls to `deepseek / deepseek-chat` with 4,096 input tokens each and a budget of USD 0.142688, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
