---
title: "glm-5.3-flashx 在 zai 的输出单价记录"
description: "模型负责接话，这次请计算器负责接账单。按 Models.dev 2026-09-19 的 zai 记录，glm-5.3-flashx 输入 8,192、输出 1,000 个 token，基础文本费约 0.00428104 美元。"
pubDate: 2026-09-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-19", "source": "https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flashx.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "zai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 zai 的模型标识 `glm-5.3-flashx`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.37 |
| 输出单价（美元 / 百万 token） | 1.25 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 131072 |

[Models.dev · 2026-09-19](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/providers/zai/models/glm-5.3-flashx.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ebfeed5f5eb53e48f6fdf659cf9907ee0172ec03/models/zhipuai/glm-5.3-flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00428104 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.37 ÷ 1,000,000 = 0.00303104` |
| 输出 | `1,000 × 1.25 ÷ 1,000,000 = 0.00125` |

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `zai / glm-5.3-flashx` 这份历史报价，100 次原请求共 0.428104 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.3042072 美元，少花 0.1238968 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `zai / glm-5.3-flashx` 的总费用控制在 0.428104 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
