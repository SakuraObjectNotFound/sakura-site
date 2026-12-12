---
title: "qwen3.6-max-preview 在 alibaba 的输出单价记录"
description: "2026-05-03 的 Models.dev 记录列出了 qwen3.6-max-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0184496 美元。"
pubDate: 2026-05-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-03", "source": "https://github.com/anomalyco/models.dev/blob/8c4d9f4696b759116d1ba920ed67fb4b96a0d495/providers/alibaba/models/qwen3.6-max-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen3.6-max-preview`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.3 |
| 输出单价（美元 / 百万 token） | 7.8 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 65536 |

[Models.dev · 2026-05-03](https://github.com/anomalyco/models.dev/blob/8c4d9f4696b759116d1ba920ed67fb4b96a0d495/providers/alibaba/models/qwen3.6-max-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8c4d9f4696b759116d1ba920ed67fb4b96a0d495)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0184496 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.3 ÷ 1,000,000 = 0.0106496` |
| 输出 | `1,000 × 7.8 ÷ 1,000,000 = 0.0078` |

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.0078 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

按表中单价，每 100 次请求有 10 次完整重试，重试会多花 0.184496 美元。如果改为将每次输入减半并保留原输出，节省的输入费用能抵消这笔开销吗？可用上方试算器比较 100 次原请求和 110 次短请求。
