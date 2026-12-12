---
title: "tencent/Hy3-preview 在 siliconflow 的输出单价记录"
description: "2026-06-18 的 Models.dev 记录列出了 tencent/Hy3-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.000800672 美元。"
pubDate: 2026-06-19
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-18", "source": "https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/providers/siliconflow/models/tencent/Hy3-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 siliconflow 的模型标识 `tencent/Hy3-preview`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.066 |
| 输出单价（美元 / 百万 token） | 0.26 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-06-18](https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/providers/siliconflow/models/tencent/Hy3-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4f254bda4ef8240a2aba239fdcb6320ab91c2f3f/models/tencent/hy3-preview.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.000800672 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.066 ÷ 1,000,000 = 0.000540672` |
| 输出 | `1,000 × 0.26 ÷ 1,000,000 = 0.00026` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.00026 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

按表中单价，每 100 次请求有 10 次完整重试，重试会多花 0.00800672 美元。如果改为将每次输入减半并保留原输出，节省的输入费用能抵消这笔开销吗？可用上方试算器比较 100 次原请求和 110 次短请求。
