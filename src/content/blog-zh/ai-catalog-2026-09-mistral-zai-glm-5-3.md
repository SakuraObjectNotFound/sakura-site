---
title: "zai-glm-5-3 在 mistral 的输出单价记录"
description: "把长串的零排整齐，就知道一次调用值多少。2026-09-18 的 Models.dev 给 mistral 上的 zai-glm-5-3 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0158688 美元。"
pubDate: 2026-09-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-18", "source": "https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/providers/mistral/models/zai-glm-5-3.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 mistral 的模型标识 `zai-glm-5-3`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.4 |
| 输出单价（美元 / 百万 token） | 4.4 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 131072 |

[Models.dev · 2026-09-18](https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/providers/mistral/models/zai-glm-5-3.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c314cc4074d459d56b499d91bec094ecb9847c1a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c314cc4074d459d56b499d91bec094ecb9847c1a/models/zhipuai/glm-5.3.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0158688 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| 输出 | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `mistral / zai-glm-5-3` 这份历史报价，100 次原请求共 1.58688 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.114784 美元，少花 0.472096 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `mistral / zai-glm-5-3` 的总费用控制在 1.58688 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
