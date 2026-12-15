---
title: "kimi-k2.5 在 moonshotai 的输出单价记录"
description: "2026-02-17 的 Models.dev 给 moonshotai 上的 kimi-k2.5 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0079152 美元。如果模型开了家复印店，这单该收多少？"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/moonshotai/models/kimi-k2.5.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 moonshotai 的模型标识 `kimi-k2.5`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.6 |
| 输出单价（美元 / 百万 token） | 3 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/moonshotai/models/kimi-k2.5.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0079152 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.6 ÷ 1,000,000 = 0.0049152` |
| 输出 | `1,000 × 3 ÷ 1,000,000 = 0.003` |

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

按 `moonshotai / kimi-k2.5` 这份历史报价，100 次原请求共 0.79152 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.600336 美元，少花 0.191184 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `moonshotai / kimi-k2.5` 的总费用控制在 0.79152 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
