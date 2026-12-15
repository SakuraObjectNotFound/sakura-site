---
title: "Qwen/Qwen4-Max on togetherai: the input rate record"
description: "At togetherai rates in Models.dev on 2026-11-24, Qwen/Qwen4-Max costs about USD 0.016788 in base text fees for 8,192 tokens in and 1,000 out. How much change for a stack of reading and a page of homework?"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
summaryZh: "按 Models.dev 2026-11-24 的 togetherai 记录，Qwen/Qwen4-Max 输入 8,192、输出 1,000 个 token，基础文本费约 0.016788 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `Qwen/Qwen4-Max` on togetherai. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 1.05 | 1.5 |
| output rate (USD per million tokens) | 3.15 | 4.5 |
| context limit (tokens) | 1000000 | 1000000 |
| output limit (tokens) | 262144 | 262144 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c36930455d7aa4753c45405c0800371c112e42ad) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/models/alibaba/qwen4-max.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.016788**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| Output | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

At the previous rates, the same request would cost USD 0.0117516.

[This month in AI](/ai/month/2026-11/)

## Reflections

At the recorded rates for `togetherai / Qwen/Qwen4-Max`, 100 original requests cost USD 1.6788. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 1.17084. That is USD 0.50796 less.

## A question to consider

For 110 calls to `togetherai / Qwen/Qwen4-Max` with 4,096 input tokens each and a budget of USD 1.6788, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
