---
title: "step-3.5-flash-2603 在 stepfun 的输入单价记录"
description: "提示词写成小论文，先让计算器读一遍。2026-04-07 的 Models.dev 给 stepfun 上的 step-3.5-flash-2603 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0011192 美元。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-07", "source": "https://github.com/anomalyco/models.dev/blob/5b37d05f829e13d96d36c008491e96caba9609c8/providers/stepfun/models/step-3.5-flash-2603.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "stepfun"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 stepfun 的模型标识 `step-3.5-flash-2603`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.1 |
| 输出单价（美元 / 百万 token） | 0.3 |
| 上下文上限 (tokens) | 256000 |
| 输出上限 (tokens) | 256000 |

[Models.dev · 2026-04-07](https://github.com/anomalyco/models.dev/blob/5b37d05f829e13d96d36c008491e96caba9609c8/providers/stepfun/models/step-3.5-flash-2603.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5b37d05f829e13d96d36c008491e96caba9609c8)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0011192 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.1 ÷ 1,000,000 = 0.0008192` |
| 输出 | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

按 `stepfun / step-3.5-flash-2603` 这份历史报价，100 次原请求共 0.11192 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.078056 美元，少花 0.033864 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `stepfun / step-3.5-flash-2603` 的总费用控制在 0.11192 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
