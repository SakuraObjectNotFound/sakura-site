---
title: "moonshotai.kimi-k2.5 在 amazon-bedrock 的上下文上限记录"
description: "2026-05-19 的 Models.dev 记录列出了 moonshotai.kimi-k2.5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0079152 美元。"
pubDate: 2026-05-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-19", "source": "https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `moonshotai.kimi-k2.5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.6 | 0.6 |
| 输出单价（美元 / 百万 token） | 3 | 3 |
| 上下文上限 (tokens) | 256000 | 262143 |
| 输出上限 (tokens) | 256000 | 16000 |

[Models.dev · 2026-05-19](https://github.com/anomalyco/models.dev/blob/356bc79d08d2da45c524fb77abfec2f1f4e3c928/providers/amazon-bedrock/models/moonshotai.kimi-k2.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/356bc79d08d2da45c524fb77abfec2f1f4e3c928)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0079152 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| 输出 | `1,000 × 3 ÷ 1,000,000 = 0.003` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

按上一版的单价计算，同一次请求的费用为 0.0079152 美元。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会把 上下文上限的测试边界从 256000 调到 262143，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
