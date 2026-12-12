---
title: "MiniMax-M3 在 minimax 的输入单价记录"
description: "2026-06-25 的 Models.dev 记录列出了 MiniMax-M3 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0036576 美元。"
pubDate: 2026-06-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-25", "source": "https://github.com/anomalyco/models.dev/blob/abcc173390c0b3f5f3095c26de5bb09fe86ec23c/providers/minimax/models/MiniMax-M3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 minimax 的模型标识 `MiniMax-M3`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.6 | 0.3 |
| 输出单价（美元 / 百万 token） | 2.4 | 1.2 |
| 上下文上限 (tokens) | 512000 | 1000000 |
| 输出上限 (tokens) | 128000 | 128000 |

[Models.dev · 2026-06-25](https://github.com/anomalyco/models.dev/blob/abcc173390c0b3f5f3095c26de5bb09fe86ec23c/providers/minimax/models/MiniMax-M3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/abcc173390c0b3f5f3095c26de5bb09fe86ec23c)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0036576 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.3 ÷ 1,000,000 = 0.0024576` |
| 输出 | `1,000 × 1.2 ÷ 1,000,000 = 0.0012` |

按上一版的单价计算，同一次请求的费用为 0.0073152 美元。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `minimax / MiniMax-M3` 这份历史报价，100 次原请求共 0.36576 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.267168 美元，少花 0.098592 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `minimax / MiniMax-M3` 的总费用控制在 0.36576 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
