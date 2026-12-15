---
title: "grok-4.7 在 xai 的输入单价记录"
description: "2026-09-21 的 Models.dev 给 xai 上的 grok-4.7 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.022384 美元。这份样例的输入比回答长，贵的也一定是它吗？"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "xai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 xai 的模型标识 `grok-4.7`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 2 |
| 输出单价（美元 / 百万 token） | 6 |
| 上下文上限 (tokens) | 500000 |
| 输出上限 (tokens) | 500000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/providers/xai/models/grok-4.7.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ce2cb0547484fb62bee8813352123d5a6a5f550b) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ce2cb0547484fb62bee8813352123d5a6a5f550b/models/xai/grok-4.7.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.022384 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2 ÷ 1,000,000 = 0.016384` |
| 输出 | `1,000 × 6 ÷ 1,000,000 = 0.006` |

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `xai / grok-4.7` 这份历史报价，100 次原请求共 2.2384 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.56112 美元，少花 0.67728 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `xai / grok-4.7` 的总费用控制在 2.2384 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
