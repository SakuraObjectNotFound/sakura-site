---
title: "amazon.nova-lite-v1:0 在 amazon-bedrock 的输出上限记录"
description: "按 Models.dev 2026-09-11 的 amazon-bedrock 记录，amazon.nova-lite-v1:0 输入 8,192、输出 1,000 个 token，基础文本费约 0.00073152 美元。长问题、短回答，账单偏向哪一头？"
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `amazon.nova-lite-v1:0`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.06 | 0.06 |
| 输出单价（美元 / 百万 token） | 0.24 | 0.24 |
| 上下文上限 (tokens) | 300000 | 300000 |
| 输出上限 (tokens) | 8192 | 10000 |

[Models.dev · 2026-09-11](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/models/amazon/nova-lite.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00073152 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.06 ÷ 1,000,000 = 0.00049152` |
| 输出 | `1,000 × 0.24 ÷ 1,000,000 = 0.00024` |

按上一版的单价计算，同一次请求的费用为 0.00073152 美元。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `amazon-bedrock / amazon.nova-lite-v1:0` 这份历史报价，100 次原请求共 0.073152 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.0534336 美元，少花 0.0197184 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / amazon.nova-lite-v1:0` 的总费用控制在 0.073152 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
