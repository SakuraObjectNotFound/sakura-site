---
title: "qwen3.8-27b 在 alibaba 的上下文上限记录"
description: "2026-11-24 的 Models.dev 记录列出了 qwen3.8-27b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.007096 美元。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen3.8-27b`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.5 | 0.5 |
| 输出单价（美元 / 百万 token） | 3 | 3 |
| 上下文上限 (tokens) | 262144 | 1000000 |
| 输出上限 (tokens) | 32768 | 131072 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/providers/alibaba/models/qwen3.8-27b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/6e08b664cab89d450bd86636b1de46b1632df8a0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/6e08b664cab89d450bd86636b1de46b1632df8a0/models/alibaba/qwen3.8-27b.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.007096 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| 输出 | `1,000 × 3 ÷ 1,000,000 = 0.003` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

按上一版的单价计算，同一次请求的费用为 0.007096 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会把 上下文上限的测试边界从 262144 调到 1000000，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
