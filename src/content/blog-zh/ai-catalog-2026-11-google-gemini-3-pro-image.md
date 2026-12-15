---
title: "gemini-3-pro-image 在 google 的输出单价记录"
description: "2026-11-15 的 Models.dev 给 google 上的 gemini-3-pro-image 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.028384 美元。长问题、短回答，账单偏向哪一头？"
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 google 的模型标识 `gemini-3-pro-image`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 2 | 2 |
| 输出单价（美元 / 百万 token） | 120 | 12 |
| 上下文上限 (tokens) | 65536 | 65536 |
| 输出上限 (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-3-pro-image.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-3-pro-image.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.028384 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| 输出 | `1,000 × 12 ÷ 1,000,000 = 0.012` |

按上一版的单价计算，同一次请求的费用为 0.136384 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `google / gemini-3-pro-image` 这份历史报价，100 次原请求共 2.8384 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 2.22112 美元，少花 0.61728 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `google / gemini-3-pro-image` 的总费用控制在 2.8384 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
