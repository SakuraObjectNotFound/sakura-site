---
title: "qwen3.8-flash 在 alibaba 的输出单价记录"
description: "给这次对话打一张带日期的小票。2026-09-02 的 Models.dev 给 alibaba 上的 qwen3.8-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0016988 美元。"
pubDate: 2026-09-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-02", "source": "https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/alibaba/models/qwen3.8-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen3.8-flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.15 |
| 输出单价（美元 / 百万 token） | 0.47 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 131072 |

[Models.dev · 2026-09-02](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/providers/alibaba/models/qwen3.8-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/241a9864813e3d9c91f16923ec805333b3ea0543) · [Model TOML](https://github.com/anomalyco/models.dev/blob/241a9864813e3d9c91f16923ec805333b3ea0543/models/alibaba/qwen3.8-flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0016988 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| 输出 | `1,000 × 0.47 ÷ 1,000,000 = 0.00047` |

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `alibaba / qwen3.8-flash` 这份历史报价，100 次原请求共 0.16988 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.119284 美元，少花 0.050596 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `alibaba / qwen3.8-flash` 的总费用控制在 0.16988 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
