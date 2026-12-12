---
title: "Qwen/Qwen3.8-2.4T-A95B 在 huggingface 的输入单价记录"
description: "2026-08-19 的 Models.dev 记录列出了 Qwen/Qwen3.8-2.4T-A95B 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.02673 美元。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/huggingface/models/Qwen/Qwen3.8-2.4T-A95B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `Qwen/Qwen3.8-2.4T-A95B`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 2.5 |
| 输出单价（美元 / 百万 token） | 6.25 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 131072 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/huggingface/models/Qwen/Qwen3.8-2.4T-A95B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/models/alibaba/qwen3.8-2.4t-a95b.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.02673 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2.5 ÷ 1,000,000 = 0.02048` |
| 输出 | `1,000 × 6.25 ÷ 1,000,000 = 0.00625` |

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.00625 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

按表中单价，每 100 次请求有 10 次完整重试，重试会多花 0.2673 美元。如果改为将每次输入减半并保留原输出，节省的输入费用能抵消这笔开销吗？可用上方试算器比较 100 次原请求和 110 次短请求。
