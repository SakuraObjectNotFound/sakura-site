---
title: "MiniMax-M4 在 minimax 的输出单价记录"
description: "2026-12-03 的 Models.dev 给 minimax 上的 MiniMax-M4 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0096536 美元。模型负责接话，这次请计算器负责接账单。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/providers/minimax/models/MiniMax-M4.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "minimax"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 minimax 的模型标识 `MiniMax-M4`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.8 |
| 输出单价（美元 / 百万 token） | 3.1 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/providers/minimax/models/MiniMax-M4.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1da6250c78f3fbc542cae61b172ae63a33dde397) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1da6250c78f3fbc542cae61b172ae63a33dde397/models/minimax/MiniMax-M4.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0096536 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.8 ÷ 1,000,000 = 0.0065536` |
| 输出 | `1,000 × 3.1 ÷ 1,000,000 = 0.0031` |

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

按 `minimax / MiniMax-M4` 这份历史报价，100 次原请求共 0.96536 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.701448 美元，少花 0.263912 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `minimax / MiniMax-M4` 的总费用控制在 0.96536 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
