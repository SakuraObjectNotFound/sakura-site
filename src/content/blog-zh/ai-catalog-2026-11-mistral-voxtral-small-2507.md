---
title: "voxtral-small-2507 在 mistral 的输出单价记录"
description: "2026-11-29 的 Models.dev 记录列出了 voxtral-small-2507 的文本费率和长度上限。按 5,461 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0008461 美元。"
pubDate: 2026-11-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-29", "source": "https://github.com/anomalyco/models.dev/blob/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332/providers/mistral/models/voxtral-small-2507.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 mistral 的模型标识 `voxtral-small-2507`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.1 | 0.1 |
| 输出单价（美元 / 百万 token） | 0.4 | 0.3 |
| 上下文上限 (tokens) | 32768 | 32768 |
| 输出上限 (tokens) | 32000 | 32000 |

[Models.dev · 2026-11-29](https://github.com/anomalyco/models.dev/blob/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332/providers/mistral/models/voxtral-small-2507.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3969fddcd5f6f0b2a1e0abcd926ff205eaf332)

## 这次请求花多少钱

这次请求输入 5,461 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0008461 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `5,461 × 0.1 ÷ 1,000,000 = 0.0005461` |
| 输出 | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

按上一版的单价计算，同一次请求的费用为 0.0009461 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `mistral / voxtral-small-2507` 这份历史报价，100 次原请求共 0.08461 美元。把每次输入缩到 2,730 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.06303 美元，少花 0.02158 美元。

## 思考

假设仍发出 110 次请求，每次输入 2,730 个 token。想把 `mistral / voxtral-small-2507` 的总费用控制在 0.08461 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
