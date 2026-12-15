---
title: "qwen3.6-plus 在 alibaba 的输出单价记录"
description: "小数点后面住着几位房客？2026-04-04 的 Models.dev 给 alibaba 上的 qwen3.6-plus 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.003911992 美元。"
pubDate: 2026-04-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-04", "source": "https://github.com/anomalyco/models.dev/blob/1eb0b8c8e17ffddd89f53b2a3e426777dc560542/providers/alibaba/models/qwen3.6-plus.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen3.6-plus`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.276 |
| 输出单价（美元 / 百万 token） | 1.651 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 65536 |

[Models.dev · 2026-04-04](https://github.com/anomalyco/models.dev/blob/1eb0b8c8e17ffddd89f53b2a3e426777dc560542/providers/alibaba/models/qwen3.6-plus.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1eb0b8c8e17ffddd89f53b2a3e426777dc560542)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.003911992 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.276 ÷ 1,000,000 = 0.002260992` |
| 输出 | `1,000 × 1.651 ÷ 1,000,000 = 0.001651` |

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

按 `alibaba / qwen3.6-plus` 这份历史报价，100 次原请求共 0.3911992 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.30596456 美元，少花 0.08523464 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `alibaba / qwen3.6-plus` 的总费用控制在 0.3911992 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
