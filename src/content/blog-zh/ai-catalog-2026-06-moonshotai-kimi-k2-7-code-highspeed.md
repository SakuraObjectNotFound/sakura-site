---
title: "kimi-k2.7-code-highspeed 在 moonshotai 的输出单价记录"
description: "这份样例的输入比回答长，贵的也一定是它吗？按 Models.dev 2026-06-16 的 moonshotai 记录，kimi-k2.7-code-highspeed 输入 8,192、输出 1,000 个 token，基础文本费约 0.0235648 美元。"
pubDate: 2026-06-17
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-16", "source": "https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/providers/moonshotai/models/kimi-k2.7-code-highspeed.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 moonshotai 的模型标识 `kimi-k2.7-code-highspeed`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.9 |
| 输出单价（美元 / 百万 token） | 8 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-06-16](https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/providers/moonshotai/models/kimi-k2.7-code-highspeed.toml) · [Git](https://github.com/anomalyco/models.dev/commit/abb6c053f42506317d33a5e670fbbd80061716a2) · [Model TOML](https://github.com/anomalyco/models.dev/blob/abb6c053f42506317d33a5e670fbbd80061716a2/models/moonshotai/kimi-k2.7-code.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0235648 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.9 ÷ 1,000,000 = 0.0155648` |
| 输出 | `1,000 × 8 ÷ 1,000,000 = 0.008` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `moonshotai / kimi-k2.7-code-highspeed` 这份历史报价，100 次原请求共 2.35648 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.736064 美元，少花 0.620416 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `moonshotai / kimi-k2.7-code-highspeed` 的总费用控制在 2.35648 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
