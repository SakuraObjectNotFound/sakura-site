---
title: "Qwen/Qwen3.5-35B-A3B 在 siliconflow 的输出单价记录"
description: "按 Models.dev 2026-06-27 的 siliconflow 记录，Qwen/Qwen3.5-35B-A3B 输入 8,192、输出 1,000 个 token，基础文本费约 0.00376608 美元。模型可以多聊几句，计算器只报一个数。"
pubDate: 2026-06-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-27", "source": "https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-35B-A3B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 siliconflow 的模型标识 `Qwen/Qwen3.5-35B-A3B`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.24 |
| 输出单价（美元 / 百万 token） | 1.8 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 262144 |

[Models.dev · 2026-06-27](https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/providers/siliconflow/models/Qwen/Qwen3.5-35B-A3B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba) · [Model TOML](https://github.com/anomalyco/models.dev/blob/521bb2c01f05b42560adfa55d2a8acc9ba0e08ba/models/alibaba/qwen3.5-35b-a3b.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00376608 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.24 ÷ 1,000,000 = 0.00196608` |
| 输出 | `1,000 × 1.8 ÷ 1,000,000 = 0.0018` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `siliconflow / Qwen/Qwen3.5-35B-A3B` 这份历史报价，100 次原请求共 0.376608 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.3061344 美元，少花 0.0704736 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `siliconflow / Qwen/Qwen3.5-35B-A3B` 的总费用控制在 0.376608 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
