---
title: "qwen3.5-flash 在 alibaba 的输出单价记录"
description: "2026-09-28 的 Models.dev 记录列出了 qwen3.5-flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0012192 美元。"
pubDate: 2026-09-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-28", "source": "https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.5-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen3.5-flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.1 |
| 输出单价（美元 / 百万 token） | 0.4 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 65536 |

[Models.dev · 2026-09-28](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/providers/alibaba/models/qwen3.5-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5bb82699001d63ffd26e09b9a40dcea764131a4b) · [Model TOML](https://github.com/anomalyco/models.dev/blob/5bb82699001d63ffd26e09b9a40dcea764131a4b/models/alibaba/qwen3.5-flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0012192 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| 输出 | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `alibaba / qwen3.5-flash` 这份历史报价，100 次原请求共 0.12192 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.089056 美元，少花 0.032864 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `alibaba / qwen3.5-flash` 的总费用控制在 0.12192 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
