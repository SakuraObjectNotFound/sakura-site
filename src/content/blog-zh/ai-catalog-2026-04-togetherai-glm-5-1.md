---
title: "zai-org/GLM-5.1 在 togetherai 的上下文上限记录"
description: "2026-04-10 的 Models.dev 记录列出了 zai-org/GLM-5.1 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
pubDate: 2026-04-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-10", "source": "https://github.com/anomalyco/models.dev/blob/61573f666ae461ef18f678212a21acbf5dd32cf0/providers/togetherai/models/zai-org/GLM-5.1.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 togetherai 的模型标识 `zai-org/GLM-5.1`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.4 | 1.4 |
| 输出单价（美元 / 百万 token） | 4.4 | 4.4 |
| 上下文上限 (tokens) | 200000 | 202752 |
| 输出上限 (tokens) | 131072 | 131072 |

[Models.dev · 2026-04-10](https://github.com/anomalyco/models.dev/blob/61573f666ae461ef18f678212a21acbf5dd32cf0/providers/togetherai/models/zai-org/GLM-5.1.toml) · [Git](https://github.com/anomalyco/models.dev/commit/61573f666ae461ef18f678212a21acbf5dd32cf0)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0158688 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| 输出 | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

按上一版的单价计算，同一次请求的费用为 0.0158688 美元。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

按 `togetherai / zai-org/GLM-5.1` 这份历史报价，100 次原请求共 1.58688 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.114784 美元，少花 0.472096 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `togetherai / zai-org/GLM-5.1` 的总费用控制在 1.58688 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
