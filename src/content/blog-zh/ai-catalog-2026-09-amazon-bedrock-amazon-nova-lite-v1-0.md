---
title: "amazon.nova-lite-v1:0 在 amazon-bedrock 的输出上限记录"
description: "2026-09-11 的 Models.dev 记录列出了 amazon.nova-lite-v1:0 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00073152 美元。"
pubDate: 2026-09-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-11", "source": "https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `amazon.nova-lite-v1:0`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.06 | 0.06 |
| 输出单价（美元 / 百万 token） | 0.24 | 0.24 |
| 上下文上限 (tokens) | 300000 | 300000 |
| 输出上限 (tokens) | 8192 | 10000 |

[Models.dev · 2026-09-11](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/providers/amazon-bedrock/models/amazon.nova-lite-v1%3A0.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ee77699da79a10fbab0caa9ca62cbdab7c82ba8a/models/amazon/nova-lite.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00073152 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.06 ÷ 1,000,000 = 0.00049152` |
| 输出 | `1,000 × 0.24 ÷ 1,000,000 = 0.00024` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

按上一版的单价计算，同一次请求的费用为 0.00073152 美元。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

我会把 输出上限的测试边界从 8192 调到 10000，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
