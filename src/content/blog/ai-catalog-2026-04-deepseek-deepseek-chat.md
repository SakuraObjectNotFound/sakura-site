---
title: "deepseek-chat on deepseek: the input rate record"
description: "The 2026-04-25 catalog entry for deepseek-chat records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.00142688."
pubDate: 2026-04-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-25", "source": "https://github.com/anomalyco/models.dev/blob/f458b199942e7b5f565a14ce9455faf1d07146ad/providers/deepseek/models/deepseek-chat.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
summaryZh: "2026-04-25 的 Models.dev 记录列出了 deepseek-chat 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00142688 美元。"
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
