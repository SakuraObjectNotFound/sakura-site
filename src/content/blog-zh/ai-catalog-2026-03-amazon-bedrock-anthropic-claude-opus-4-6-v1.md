---
title: "anthropic.claude-opus-4-6-v1 在 amazon-bedrock 的上下文上限记录"
description: "2026-03-18 的 Models.dev 记录列出了 anthropic.claude-opus-4-6-v1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
pubDate: 2026-03-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-18", "source": "https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "amazon-bedrock"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 amazon-bedrock 的模型标识 `anthropic.claude-opus-4-6-v1`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 5 | 5 |
| 输出单价（美元 / 百万 token） | 25 | 25 |
| 上下文上限 (tokens) | 200000 | 1000000 |
| 输出上限 (tokens) | 128000 | 128000 |

[Models.dev · 2026-03-18](https://github.com/anomalyco/models.dev/blob/0527f019af878175cf161af5dfe78c72bb311f50/providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0527f019af878175cf161af5dfe78c72bb311f50)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.06596 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| 输出 | `1,000 × 25 ÷ 1,000,000 = 0.025` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

按上一版的单价计算，同一次请求的费用为 0.06596 美元。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

我会把 上下文上限的测试边界从 200000 调到 1000000，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
