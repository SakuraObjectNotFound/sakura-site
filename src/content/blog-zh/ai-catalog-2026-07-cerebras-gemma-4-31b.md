---
title: "gemma-4-31b 在 cerebras 的输入单价记录"
description: "2026-07-01 的 Models.dev 给 cerebras 上的 gemma-4-31b 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00960008 美元。这份样例的输入比回答长，贵的也一定是它吗？"
pubDate: 2026-07-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-01", "source": "https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cerebras"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 cerebras 的模型标识 `gemma-4-31b`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.99 |
| 输出单价（美元 / 百万 token） | 1.49 |
| 上下文上限 (tokens) | 131072 |
| 输出上限 (tokens) | 40960 |

[Models.dev · 2026-07-01](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/providers/cerebras/models/gemma-4-31b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fbd0eac493ef91be30dfc1a68291833e5d7c3f17) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fbd0eac493ef91be30dfc1a68291833e5d7c3f17/models/google/gemma-4-31b-it.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00960008 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.99 ÷ 1,000,000 = 0.00811008` |
| 输出 | `1,000 × 1.49 ÷ 1,000,000 = 0.00149` |

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

按 `cerebras / gemma-4-31b` 这份历史报价，100 次原请求共 0.960008 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.6099544 美元，少花 0.3500536 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `cerebras / gemma-4-31b` 的总费用控制在 0.960008 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
