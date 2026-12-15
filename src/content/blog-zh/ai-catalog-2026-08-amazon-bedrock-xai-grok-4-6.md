---
title: "xai.grok-4.6 在 amazon-bedrock 的输入单价记录"
description: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-08-19 的 amazon-bedrock 记录，xai.grok-4.6 输入 8,192、输出 1,000 个 token，基础文本费约 0.0246224 美元。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/providers/amazon-bedrock/models/xai.grok-4.6.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `xai.grok-4.6`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 2.2 |
| 输出单价（美元 / 百万 token） | 6.6 |
| 上下文上限 (tokens) | 500000 |
| 输出上限 (tokens) | 500000 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/providers/amazon-bedrock/models/xai.grok-4.6.toml) · [Git](https://github.com/anomalyco/models.dev/commit/10b6f981589e460fc367dd84b6d9e2b482b2525f) · [Model TOML](https://github.com/anomalyco/models.dev/blob/10b6f981589e460fc367dd84b6d9e2b482b2525f/models/xai/grok-4.6.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0246224 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2.2 ÷ 1,000,000 = 0.0180224` |
| 输出 | `1,000 × 6.6 ÷ 1,000,000 = 0.0066` |

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `amazon-bedrock / xai.grok-4.6` 这份历史报价，100 次原请求共 2.46224 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.717232 美元，少花 0.745008 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / xai.grok-4.6` 的总费用控制在 2.46224 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
