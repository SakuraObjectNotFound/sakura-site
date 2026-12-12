---
title: "kimi-k2.7-code 在 moonshotai 的输出单价记录"
description: "2026-06-12 的 Models.dev 记录列出了 kimi-k2.7-code 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0117824 美元。"
pubDate: 2026-06-13
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-12", "source": "https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "moonshotai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 moonshotai 的模型标识 `kimi-k2.7-code`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.95 |
| 输出单价（美元 / 百万 token） | 4 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-06-12](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/providers/moonshotai/models/kimi-k2.7-code.toml) · [Git](https://github.com/anomalyco/models.dev/commit/32f2c6de2a781b8d894dd12e9706dee5663a48eb) · [Model TOML](https://github.com/anomalyco/models.dev/blob/32f2c6de2a781b8d894dd12e9706dee5663a48eb/models/moonshotai/kimi-k2.7-code.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0117824 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.95 ÷ 1,000,000 = 0.0077824` |
| 输出 | `1,000 × 4 ÷ 1,000,000 = 0.004` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `moonshotai / kimi-k2.7-code` 这份历史报价，100 次原请求共 1.17824 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.868032 美元，少花 0.310208 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `moonshotai / kimi-k2.7-code` 的总费用控制在 1.17824 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
