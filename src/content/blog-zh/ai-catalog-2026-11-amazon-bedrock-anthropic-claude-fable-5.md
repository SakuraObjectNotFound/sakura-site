---
title: "anthropic.claude-fable-5 在 amazon-bedrock 的输入单价记录"
description: "省字之前，先查查哪一边的字更贵。2026-11-19 的 Models.dev 给 amazon-bedrock 上的 anthropic.claude-fable-5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.145112 美元。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-fable-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `anthropic.claude-fable-5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 10 | 11 |
| 输出单价（美元 / 百万 token） | 50 | 55 |
| 上下文上限 (tokens) | 1000000 | 1000000 |
| 输出上限 (tokens) | 128000 | 128000 |

[Models.dev · 2026-11-19](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/providers/amazon-bedrock/models/anthropic.claude-fable-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4d96b1f6a298191f3f7737a6c252e0fd1a95d80a/models/anthropic/claude-fable-5.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.145112 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 11 ÷ 1,000,000 = 0.090112` |
| 输出 | `1,000 × 55 ÷ 1,000,000 = 0.055` |

按上一版的单价计算，同一次请求的费用为 0.13192 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `amazon-bedrock / anthropic.claude-fable-5` 这份历史报价，100 次原请求共 14.5112 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 11.00616 美元，少花 3.50504 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `amazon-bedrock / anthropic.claude-fable-5` 的总费用控制在 14.5112 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
