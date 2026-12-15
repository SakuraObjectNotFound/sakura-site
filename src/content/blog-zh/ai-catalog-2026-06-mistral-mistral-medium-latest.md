---
title: "mistral-medium-latest 在 mistral 的输入单价记录"
description: "2026-06-04 的 Models.dev 给 mistral 上的 mistral-medium-latest 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0052768 美元。提示词写成小论文，先让计算器读一遍。"
pubDate: 2026-06-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-04", "source": "https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 mistral 的模型标识 `mistral-medium-latest`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.5 | 0.4 |
| 输出单价（美元 / 百万 token） | 7.5 | 2 |
| 上下文上限 (tokens) | 262144 | 262144 |
| 输出上限 (tokens) | 262144 | 262144 |

[Models.dev · 2026-06-04](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/providers/mistral/models/mistral-medium-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4bbb2c486f3168c7dd796ec8a9190d243d03cb99) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4bbb2c486f3168c7dd796ec8a9190d243d03cb99/models/mistral/mistral-medium-latest.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0052768 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.4 ÷ 1,000,000 = 0.0032768` |
| 输出 | `1,000 × 2 ÷ 1,000,000 = 0.002` |

按上一版的单价计算，同一次请求的费用为 0.019788 美元。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `mistral / mistral-medium-latest` 这份历史报价，100 次原请求共 0.52768 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.400224 美元，少花 0.127456 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `mistral / mistral-medium-latest` 的总费用控制在 0.52768 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
