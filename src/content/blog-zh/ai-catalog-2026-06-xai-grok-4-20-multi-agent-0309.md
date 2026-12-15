---
title: "grok-4.20-multi-agent-0309 在 xai 的上下文上限记录"
description: "2026-06-09 的 Models.dev 给 xai 上的 grok-4.20-multi-agent-0309 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.01274 美元。模型负责接话，这次请计算器负责接账单。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-09", "source": "https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-multi-agent-0309.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 xai 的模型标识 `grok-4.20-multi-agent-0309`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.25 | 1.25 |
| 输出单价（美元 / 百万 token） | 2.5 | 2.5 |
| 上下文上限 (tokens) | 2000000 | 1000000 |
| 输出上限 (tokens) | 30000 | 30000 |

[Models.dev · 2026-06-09](https://github.com/anomalyco/models.dev/blob/b6e8a23d766e720bf00882d9707670184d336fe6/providers/xai/models/grok-4.20-multi-agent-0309.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b6e8a23d766e720bf00882d9707670184d336fe6)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.01274 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.25 ÷ 1,000,000 = 0.01024` |
| 输出 | `1,000 × 2.5 ÷ 1,000,000 = 0.0025` |

按上一版的单价计算，同一次请求的费用为 0.01274 美元。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `xai / grok-4.20-multi-agent-0309` 这份历史报价，100 次原请求共 1.274 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.8382 美元，少花 0.4358 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `xai / grok-4.20-multi-agent-0309` 的总费用控制在 1.274 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
