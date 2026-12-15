---
title: "deepseek-v4-flash-vision-exp 在 deepseek 的输入单价记录"
description: "按百万标价，问一次究竟花多少？2026-08-21 的 Models.dev 给 deepseek 上的 deepseek-v4-flash-vision-exp 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00142688 美元。"
pubDate: 2026-08-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-21", "source": "https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "deepseek"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 deepseek 的模型标识 `deepseek-v4-flash-vision-exp`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.14 |
| 输出单价（美元 / 百万 token） | 0.28 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 384000 |

[Models.dev · 2026-08-21](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/providers/deepseek/models/deepseek-v4-flash-vision-exp.toml) · [Git](https://github.com/anomalyco/models.dev/commit/f531977ba7de896f96b26a83181fa96d625d7de0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/f531977ba7de896f96b26a83181fa96d625d7de0/models/deepseek/deepseek-v4-flash-vision-exp.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00142688 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.14 ÷ 1,000,000 = 0.00114688` |
| 输出 | `1,000 × 0.28 ÷ 1,000,000 = 0.00028` |

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `deepseek / deepseek-v4-flash-vision-exp` 这份历史报价，100 次原请求共 0.142688 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.0938784 美元，少花 0.0488096 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `deepseek / deepseek-v4-flash-vision-exp` 的总费用控制在 0.142688 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
