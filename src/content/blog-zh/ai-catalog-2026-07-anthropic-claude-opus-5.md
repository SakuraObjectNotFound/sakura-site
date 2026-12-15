---
title: "claude-opus-5 在 anthropic 的输出单价记录"
description: "按 Models.dev 2026-07-24 的 anthropic 记录，claude-opus-5 输入 8,192、输出 1,000 个 token，基础文本费约 0.06596 美元。这份样例的输入比回答长，贵的也一定是它吗？"
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 anthropic 的模型标识 `claude-opus-5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 5 |
| 输出单价（美元 / 百万 token） | 25 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 128000 |

[Models.dev · 2026-07-24](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/342b5572a06735d0efa8c3c419589051199459d8) · [Model TOML](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/models/anthropic/claude-opus-5.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.06596 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| 输出 | `1,000 × 25 ÷ 1,000,000 = 0.025` |

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

按 `anthropic / claude-opus-5` 这份历史报价，100 次原请求共 6.596 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 5.0028 美元，少花 1.5932 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `anthropic / claude-opus-5` 的总费用控制在 6.596 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
