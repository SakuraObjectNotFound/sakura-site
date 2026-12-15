---
title: "openai.gpt-6.1-terra 在 amazon-bedrock 的输出单价记录"
description: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-10-28 的 amazon-bedrock 记录，openai.gpt-6.1-terra 输入 8,192、输出 1,000 个 token，基础文本费约 0.0145112 美元。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-28", "source": "https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/providers/amazon-bedrock/models/openai.gpt-6.1-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `openai.gpt-6.1-terra`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.1 |
| 输出单价（美元 / 百万 token） | 5.5 |
| 上下文上限 (tokens) | 1050000 |
| 输出上限 (tokens) | 128000 |

[Models.dev · 2026-10-28](https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/providers/amazon-bedrock/models/openai.gpt-6.1-terra.toml) · [Git](https://github.com/anomalyco/models.dev/commit/849623424764ce70c73e5d390cbbcaf527a41354) · [Model TOML](https://github.com/anomalyco/models.dev/blob/849623424764ce70c73e5d390cbbcaf527a41354/models/openai/gpt-6.1-terra.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0145112 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.1 ÷ 1,000,000 = 0.0090112` |
| 输出 | `1,000 × 5.5 ÷ 1,000,000 = 0.0055` |

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

按 `amazon-bedrock / openai.gpt-6.1-terra` 这份历史报价，100 次原请求共 1.45112 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.100616 美元，少花 0.350504 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / openai.gpt-6.1-terra` 的总费用控制在 1.45112 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
