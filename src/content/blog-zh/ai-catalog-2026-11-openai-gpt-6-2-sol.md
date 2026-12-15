---
title: "gpt-6.2-sol 在 openai 的输出单价记录"
description: "2026-11-17 的 Models.dev 给 openai 上的 gpt-6.2-sol 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.026384 美元。提示词写成小论文，先让计算器读一遍。"
pubDate: 2026-11-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-17", "source": "https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-sol.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "openai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 openai 的模型标识 `gpt-6.2-sol`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 2 |
| 输出单价（美元 / 百万 token） | 10 |
| 上下文上限 (tokens) | 1050000 |
| 输出上限 (tokens) | 128000 |

[Models.dev · 2026-11-17](https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/providers/openai/models/gpt-6.2-sol.toml) · [Git](https://github.com/anomalyco/models.dev/commit/2dbda9a2febeb5f62e116729ea0288ca75230129) · [Model TOML](https://github.com/anomalyco/models.dev/blob/2dbda9a2febeb5f62e116729ea0288ca75230129/models/openai/gpt-6.2-sol.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.026384 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| 输出 | `1,000 × 10 ÷ 1,000,000 = 0.01` |

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `openai / gpt-6.2-sol` 这份历史报价，100 次原请求共 2.6384 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 2.00112 美元，少花 0.63728 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `openai / gpt-6.2-sol` 的总费用控制在 2.6384 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
