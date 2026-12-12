---
title: "gemini-nano-banana-2.1 在 google 的输出单价记录"
description: "2026-11-15 的 Models.dev 记录列出了 gemini-nano-banana-2.1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.019788 美元。"
pubDate: 2026-11-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-15", "source": "https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 google 的模型标识 `gemini-nano-banana-2.1`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.5 | 1.5 |
| 输出单价（美元 / 百万 token） | 30 | 7.5 |
| 上下文上限 (tokens) | 131072 | 131072 |
| 输出上限 (tokens) | 32768 | 32768 |

[Models.dev · 2026-11-15](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/providers/google/models/gemini-nano-banana-2.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/fe0cfe614c46d6dea946de1406ebe606396f94a6) · [Model TOML](https://github.com/anomalyco/models.dev/blob/fe0cfe614c46d6dea946de1406ebe606396f94a6/models/google/gemini-nano-banana-2.1.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.019788 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| 输出 | `1,000 × 7.5 ÷ 1,000,000 = 0.0075` |

按上一版的单价计算，同一次请求的费用为 0.042288 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `google / gemini-nano-banana-2.1` 这份历史报价，100 次原请求共 1.9788 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.50084 美元，少花 0.47796 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `google / gemini-nano-banana-2.1` 的总费用控制在 1.9788 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
