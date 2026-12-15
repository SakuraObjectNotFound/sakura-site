---
title: "anthropic.claude-sonnet-4-6 在 amazon-bedrock 的上下文上限记录"
description: "2026-03-18 的 Models.dev 给 amazon-bedrock 上的 anthropic.claude-sonnet-4-6 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.039576 美元。把上下文往里塞时，记得给账单也留个座。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-sonnet-4-6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `anthropic.claude-sonnet-4-6`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 3 | 3 |
| 输出单价（美元 / 百万 token） | 15 | 15 |
| 上下文上限 (tokens) | 200000 | 1000000 |
| 输出上限 (tokens) | 64000 | 64000 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-sonnet-4-6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0527f019af878175cf161af5dfe78c72bb311f50)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.039576 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| 输出 | `1,000 × 15 ÷ 1,000,000 = 0.015` |

按上一版的单价计算，同一次请求的费用为 0.039576 美元。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

按 `amazon-bedrock / anthropic.claude-sonnet-4-6` 这份历史报价，100 次原请求共 3.9576 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 3.00168 美元，少花 0.95592 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / anthropic.claude-sonnet-4-6` 的总费用控制在 3.9576 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
