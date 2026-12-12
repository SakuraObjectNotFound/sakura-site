---
title: "LiquidAI/LFM2-24B-A2B 在 togetherai 的输出单价记录"
description: "2026-06-11 的 Models.dev 记录列出了 LiquidAI/LFM2-24B-A2B 的文本费率和长度上限。按 5,461 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00028383 美元。"
pubDate: 2026-06-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://github.com/anomalyco/models.dev/blob/8521822a96646343d75923f5405d4b64687943bb/providers/togetherai/models/LiquidAI/LFM2-24B-A2B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 togetherai 的模型标识 `LiquidAI/LFM2-24B-A2B`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.03 |
| 输出单价（美元 / 百万 token） | 0.12 |
| 上下文上限 (tokens) | 32768 |
| 输出上限 (tokens) | 32768 |

[Models.dev · 2026-06-11](https://github.com/anomalyco/models.dev/blob/8521822a96646343d75923f5405d4b64687943bb/providers/togetherai/models/LiquidAI/LFM2-24B-A2B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8521822a96646343d75923f5405d4b64687943bb)

## 这次请求花多少钱

这次请求输入 5,461 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00028383 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `5,461 × 0.03 ÷ 1,000,000 = 0.00016383` |
| 输出 | `1,000 × 0.12 ÷ 1,000,000 = 0.00012` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.00012 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

把这批请求的输入量改为 10,922，保持输出不变，哪一项费用会变化？
