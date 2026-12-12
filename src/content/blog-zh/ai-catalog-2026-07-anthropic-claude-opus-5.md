---
title: "claude-opus-5 在 anthropic 的输出单价记录"
description: "2026-07-24 的 Models.dev 记录列出了 claude-opus-5 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.06596 美元。"
pubDate: 2026-07-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-24", "source": "https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "anthropic"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 anthropic 的模型标识 `claude-opus-5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 5 |
| 输出单价（美元 / 百万 token） | 25 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 128000 |

[Models.dev · 2026-07-24](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/providers/anthropic/models/claude-opus-5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/342b5572a06735d0efa8c3c419589051199459d8) · [Model TOML](https://github.com/anomalyco/models.dev/blob/342b5572a06735d0efa8c3c419589051199459d8/models/anthropic/claude-opus-5.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.06596 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 5 ÷ 1,000,000 = 0.04096` |
| 输出 | `1,000 × 25 ÷ 1,000,000 = 0.025` |

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.025 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

按表中单价，每 100 次请求有 10 次完整重试，重试会多花 0.6596 美元。如果改为将每次输入减半并保留原输出，节省的输入费用能抵消这笔开销吗？可用上方试算器比较 100 次原请求和 110 次短请求。
