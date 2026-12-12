---
title: "ministral-8b-latest 在 mistral 的输出上限记录"
description: "2026-11-23 的 Models.dev 记录列出了 ministral-8b-latest 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0013788 美元。"
pubDate: 2026-11-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-23", "source": "https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-8b-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 mistral 的模型标识 `ministral-8b-latest`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.15 | 0.15 |
| 输出单价（美元 / 百万 token） | 0.15 | 0.15 |
| 上下文上限 (tokens) | 262144 | 262144 |
| 输出上限 (tokens) | 128000 | 262144 |

[Models.dev · 2026-11-23](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/providers/mistral/models/ministral-8b-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a6dee4f194b473a5c22fc446827eba899604d807) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a6dee4f194b473a5c22fc446827eba899604d807/models/mistral/ministral-3-8b-instruct-2512.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0013788 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| 输出 | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

按上一版的单价计算，同一次请求的费用为 0.0013788 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `mistral / ministral-8b-latest` 这份历史报价，100 次原请求共 0.13788 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.084084 美元，少花 0.053796 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `mistral / ministral-8b-latest` 的总费用控制在 0.13788 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
