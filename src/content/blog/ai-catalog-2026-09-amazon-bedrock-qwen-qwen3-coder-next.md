---
title: "qwen.qwen3-coder-next on amazon-bedrock: the input rate record"
description: "The menu quotes a million tokens. How much for one serving? Price 8,192 input and 1,000 output tokens for qwen.qwen3-coder-next on amazon-bedrock using the 2026-09-11 Models.dev snapshot. Base text cost comes to about USD 0.005296."
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://github.com/anomalyco/models.dev/blob/2427c8d0b4da97b5af55bee3fb22c93bd248cc23/providers/amazon-bedrock/models/qwen.qwen3-coder-next.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
summaryZh: "按百万标价，问一次究竟花多少？2026-09-11 的 Models.dev 给 amazon-bedrock 上的 qwen.qwen3-coder-next 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.005296 美元。"
updatedDate: 2026-12-12
---

## Read the versioned record

This entry concerns model ID `qwen.qwen3-coder-next` on amazon-bedrock. The date identifies the catalog commit. Rates and limits below describe that snapshot.

| Field | Previous record | This record |
|---|---|---|
| input rate (USD per million tokens) | 0.22 | 0.5 |
| output rate (USD per million tokens) | 1.8 | 1.2 |
| context limit (tokens) | 131072 | 262144 |
| output limit (tokens) | 65536 | 65536 |

[Models.dev · 2026-09-11](https://github.com/anomalyco/models.dev/blob/2427c8d0b4da97b5af55bee3fb22c93bd248cc23/providers/amazon-bedrock/models/qwen.qwen3-coder-next.toml) · [Git](https://github.com/anomalyco/models.dev/commit/2427c8d0b4da97b5af55bee3fb22c93bd248cc23) · [Model TOML](https://github.com/anomalyco/models.dev/blob/2427c8d0b4da97b5af55bee3fb22c93bd248cc23/models/alibaba/qwen3-coder-next.toml)

## Cost of a single request

For 8,192 uncached input tokens and 1,000 output tokens, the two charges add up to **USD 0.005296**.

| Text charge | Calculation in USD |
|---|---|
| Input | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| Output | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

At the previous rates, the same request would cost USD 0.00360224.

[This month in AI](/ai/month/2026-09/)

## Reflections

At the recorded rates for `amazon-bedrock / qwen.qwen3-coder-next`, 100 original requests cost USD 0.5296. With 4,096 input tokens and the same 1,000 output tokens per request, 110 requests including ten full retries cost USD 0.35728. That is USD 0.17232 less.

## A question to consider

For 110 calls to `amazon-bedrock / qwen.qwen3-coder-next` with 4,096 input tokens each and a budget of USD 0.5296, how many whole output tokens per call can you afford on average? Which limits in the table could reduce that number?
