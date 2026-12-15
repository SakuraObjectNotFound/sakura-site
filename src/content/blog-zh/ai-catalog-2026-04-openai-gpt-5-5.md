---
title: "gpt-5.5 在 openai 的输出上限记录"
description: "2026-04-26 的 Models.dev 给 openai 上的 gpt-5.5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.07096 美元。给这次对话打一张带日期的小票。"
pubDate: 2026-04-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-26", "source": "https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 openai 的模型标识 `gpt-5.5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 5 | 5 |
| 输出单价（美元 / 百万 token） | 30 | 30 |
| 上下文上限 (tokens) | 1050000 | 1050000 |
| 输出上限 (tokens) | 130000 | 128000 |

[Models.dev · 2026-04-26](https://github.com/anomalyco/models.dev/blob/c5c803f4153a6b8c9023115a7827dda805aedebd/providers/openai/models/gpt-5.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c5c803f4153a6b8c9023115a7827dda805aedebd)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.07096 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| 输出 | `1,000 × 30 ÷ 1,000,000 = 0.03` |

按上一版的单价计算，同一次请求的费用为 0.07096 美元。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

按 `openai / gpt-5.5` 这份历史报价，100 次原请求共 7.096 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 5.5528 美元，少花 1.5432 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `openai / gpt-5.5` 的总费用控制在 7.096 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
