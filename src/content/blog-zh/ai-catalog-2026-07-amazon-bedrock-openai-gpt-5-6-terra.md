---
title: "openai.gpt-5.6-terra 在 amazon-bedrock 的输入单价记录"
description: "按 Models.dev 2026-07-31 的 amazon-bedrock 记录，openai.gpt-5.6-terra 输入 8,192、输出 1,000 个 token，基础文本费约 0.0312224 美元。长问题、短回答，账单偏向哪一头？"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-31", "source": "https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-terra.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `openai.gpt-5.6-terra`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 2.5 | 2.2 |
| 输出单价（美元 / 百万 token） | 15 | 13.2 |
| 上下文上限 (tokens) | 272000 | 272000 |
| 输出上限 (tokens) | 128000 | 128000 |

[Models.dev · 2026-07-31](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/providers/amazon-bedrock/models/openai.gpt-5.6-terra.toml) · [Git](https://github.com/anomalyco/models.dev/commit/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230) · [Model TOML](https://github.com/anomalyco/models.dev/blob/9e256d7a4e751b5b7e0b1a34d75cb69c7c315230/models/openai/gpt-5.6-terra.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0312224 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2.2 ÷ 1,000,000 = 0.0180224` |
| 输出 | `1,000 × 13.2 ÷ 1,000,000 = 0.0132` |

按上一版的单价计算，同一次请求的费用为 0.03548 美元。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

按 `amazon-bedrock / openai.gpt-5.6-terra` 这份历史报价，100 次原请求共 3.12224 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 2.443232 美元，少花 0.679008 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / openai.gpt-5.6-terra` 的总费用控制在 3.12224 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
