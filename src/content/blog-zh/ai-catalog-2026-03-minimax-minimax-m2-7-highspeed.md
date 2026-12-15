---
title: "MiniMax-M2.7-highspeed 在 minimax 的输出单价记录"
description: "按百万标价，问一次究竟花多少？2026-03-18 的 Models.dev 给 minimax 上的 MiniMax-M2.7-highspeed 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0073152 美元。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/380f9dd8eb4e93347e877747c258777c9bce1615/providers/minimax/models/MiniMax-M2.7-highspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 minimax 的模型标识 `MiniMax-M2.7-highspeed`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.6 |
| 输出单价（美元 / 百万 token） | 2.4 |
| 上下文上限 (tokens) | 204800 |
| 输出上限 (tokens) | 131072 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/380f9dd8eb4e93347e877747c258777c9bce1615/providers/minimax/models/MiniMax-M2.7-highspeed.toml) · [Git](https://github.com/anomalyco/models.dev/commit/380f9dd8eb4e93347e877747c258777c9bce1615)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0073152 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| 输出 | `1,000 × 2.4 ÷ 1,000,000 = 0.0024` |

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

按 `minimax / MiniMax-M2.7-highspeed` 这份历史报价，100 次原请求共 0.73152 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.534336 美元，少花 0.197184 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `minimax / MiniMax-M2.7-highspeed` 的总费用控制在 0.73152 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
