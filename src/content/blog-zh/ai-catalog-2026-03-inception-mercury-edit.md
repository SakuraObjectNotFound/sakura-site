---
title: "mercury-edit 在 inception 的输入单价记录"
description: "2026-03-07 的 Models.dev 给 inception 上的 mercury-edit 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.002798 美元。按百万标价，问一次究竟花多少？"
pubDate: 2026-03-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-07", "source": "https://github.com/anomalyco/models.dev/blob/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8/providers/inception/models/mercury-edit.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "inception"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 inception 的模型标识 `mercury-edit`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.25 |
| 输出单价（美元 / 百万 token） | 0.75 |
| 上下文上限 (tokens) | 128000 |
| 输出上限 (tokens) | 8192 |

[Models.dev · 2026-03-07](https://github.com/anomalyco/models.dev/blob/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8/providers/inception/models/mercury-edit.toml) · [Git](https://github.com/anomalyco/models.dev/commit/442afa8c7e0cdd0d4ed8243a904b02e0fa7261d8)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.002798 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| 输出 | `1,000 × 0.75 ÷ 1,000,000 = 0.00075` |

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

按 `inception / mercury-edit` 这份历史报价，100 次原请求共 0.2798 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.19514 美元，少花 0.08466 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `inception / mercury-edit` 的总费用控制在 0.2798 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
