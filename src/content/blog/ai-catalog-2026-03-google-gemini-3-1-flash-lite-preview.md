---
title: "gemini-3.1-flash-lite-preview on google: the input rate record"
description: "The 2026-03-13 catalog entry for gemini-3.1-flash-lite-preview records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.003548."
pubDate: 2026-03-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-13", "source": "https://github.com/anomalyco/models.dev/blob/1e3bc38b313814a76e1f46c122316f7cd039cd04/providers/google/models/gemini-3.1-flash-lite-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
summaryZh: "2026-03-13 的 Models.dev 记录列出了 gemini-3.1-flash-lite-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.003548 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `gemini-3.1-flash-lite-preview` on google. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.5 | 0.25 |
| output rate (USD per million tokens) | 3 | 1.5 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-03-13](https://github.com/anomalyco/models.dev/blob/1e3bc38b313814a76e1f46c122316f7cd039cd04/providers/google/models/gemini-3.1-flash-lite-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1e3bc38b313814a76e1f46c122316f7cd039cd04)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.003548**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| Output | `1,000 × 1.5 ÷ 1,000,000 = 0.0015` |

At the previous rates, the same request would cost USD 0.007096.

[This month in AI](/ai/month/2026-03/)

## Reflections

At the recorded rates for `google / gemini-3.1-flash-lite-preview`, 100 original requests cost USD 0.3548. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.27764. That is USD 0.07716 less.

## A question to consider

For 110 calls to `google / gemini-3.1-flash-lite-preview` with 4,096 input tokens each and a budget of USD 0.3548, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
