---
title: "LiquidAI/LFM2-24B-A2B 在 togetherai 的输出单价记录"
description: "2026-06-11 的 Models.dev 给 togetherai 上的 LiquidAI/LFM2-24B-A2B 记了价。拿 5,461 个输入和 1,000 个输出 token 试算，基础文本费约 0.00028383 美元。先别心算，输入和输出各有一本账。"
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

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `togetherai / LiquidAI/LFM2-24B-A2B` 这份历史报价，100 次原请求共 0.028383 美元。把每次输入缩到 2,730 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.022209 美元，少花 0.006174 美元。

## 思考

假设仍发出 110 次请求，每次输入 2,730 个 token。想把 `togetherai / LiquidAI/LFM2-24B-A2B` 的总费用控制在 0.028383 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
