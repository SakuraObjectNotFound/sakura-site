---
title: "gpt-5.6 在 openai 的输入单价记录"
description: "一问一答，两个价签，算钱得分两行。2026-08-25 的 Models.dev 给 openai 上的 gpt-5.6 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.052768 美元。"
pubDate: 2026-08-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-25", "source": "https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 openai 的模型标识 `gpt-5.6`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 5 | 4 |
| 输出单价（美元 / 百万 token） | 30 | 20 |
| 上下文上限 (tokens) | 1050000 | 1050000 |
| 输出上限 (tokens) | 128000 | 128000 |

[Models.dev · 2026-08-25](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/providers/openai/models/gpt-5.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0b2318a699fb140b7e568228e05d3212c9f095dc) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0b2318a699fb140b7e568228e05d3212c9f095dc/models/openai/gpt-5.6-sol.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.052768 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 4 ÷ 1,000,000 = 0.032768` |
| 输出 | `1,000 × 20 ÷ 1,000,000 = 0.02` |

按上一版的单价计算，同一次请求的费用为 0.07096 美元。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `openai / gpt-5.6` 这份历史报价，100 次原请求共 5.2768 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 4.00224 美元，少花 1.27456 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `openai / gpt-5.6` 的总费用控制在 5.2768 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
