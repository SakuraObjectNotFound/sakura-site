---
title: "tencent/Hy3-preview 在 siliconflow 的输出单价记录"
description: "省字之前，先查查哪一边的字更贵。2026-06-18 的 Models.dev 给 siliconflow 上的 tencent/Hy3-preview 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.000800672 美元。"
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

按 `siliconflow / tencent/Hy3-preview` 这份历史报价，100 次原请求共 0.0800672 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.05833696 美元，少花 0.02173024 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `siliconflow / tencent/Hy3-preview` 的总费用控制在 0.0800672 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
