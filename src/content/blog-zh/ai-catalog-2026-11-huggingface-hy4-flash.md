---
title: "tencent/Hy4-flash 在 huggingface 的输入单价记录"
description: "2026-11-29 的 Models.dev 给 huggingface 上的 tencent/Hy4-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0006096 美元。长问题、短回答，账单偏向哪一头？"
pubDate: 2026-11-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-29", "source": "https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/providers/huggingface/models/tencent/Hy4-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `tencent/Hy4-flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.07 | 0.05 |
| 输出单价（美元 / 百万 token） | 0.281 | 0.2 |
| 上下文上限 (tokens) | 1048576 | 1048576 |
| 输出上限 (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-29](https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/providers/huggingface/models/tencent/Hy4-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9) · [Model TOML](https://github.com/anomalyco/models.dev/blob/d10ce0c5afe34972d33aa5f5dc2b2683389f6fd9/models/tencent/hy4-flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0006096 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.05 ÷ 1,000,000 = 0.0004096` |
| 输出 | `1,000 × 0.2 ÷ 1,000,000 = 0.0002` |

按上一版的单价计算，同一次请求的费用为 0.00085444 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `huggingface / tencent/Hy4-flash` 这份历史报价，100 次原请求共 0.06096 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.044528 美元，少花 0.016432 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / tencent/Hy4-flash` 的总费用控制在 0.06096 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
