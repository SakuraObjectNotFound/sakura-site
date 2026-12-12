---
title: "tencent/Hy4-flash on huggingface: the input rate record"
description: "The 2026-11-29 catalog entry for tencent/Hy4-flash records text rates and token limits. At 8,192 input and 1,000 output tokens, the base text charge works out to USD 0.0006096."
pubDate: 2026-11-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-29", "source": "https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/providers/huggingface/models/tencent/Hy4-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
summaryZh: "2026-11-29 的 Models.dev 记录列出了 tencent/Hy4-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0006096 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `tencent/Hy4-flash` on huggingface. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.07 | 0.05 |
| output rate (USD per million tokens) | 0.281 | 0.2 |
| context limit (tokens) | 1048576 | 1048576 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-29](https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/providers/huggingface/models/tencent/Hy4-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9) · [Model TOML](https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/models/tencent/hy4-flash.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.0006096**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.05 ÷ 1,000,000 = 0.0004096` |
| Output | `1,000 × 0.2 ÷ 1,000,000 = 0.0002` |

At the previous rates, the same request would cost USD 0.00085444.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `huggingface / tencent/Hy4-flash`, 100 original requests cost USD 0.06096. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.044528. That is USD 0.016432 less.

## A question to consider

For 110 calls to `huggingface / tencent/Hy4-flash` with 4,096 input tokens each and a budget of USD 0.06096, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
