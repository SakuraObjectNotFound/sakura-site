---
title: "qvq-max 在 alibaba 的输出单价记录"
description: "2026-02-17 的 Models.dev 记录列出了 qvq-max 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0146304 美元。"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qvq-max`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.2 |
| 输出单价（美元 / 百万 token） | 4.8 |
| 上下文上限 (tokens) | 131072 |
| 输出上限 (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/alibaba/models/qvq-max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0146304 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.2 ÷ 1,000,000 = 0.0098304` |
| 输出 | `1,000 × 4.8 ÷ 1,000,000 = 0.0048` |

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

按 `alibaba / qvq-max` 这份历史报价，100 次原请求共 1.46304 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.068672 美元，少花 0.394368 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `alibaba / qvq-max` 的总费用控制在 1.46304 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
