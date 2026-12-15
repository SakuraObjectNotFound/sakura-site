---
title: "deepseek-ai/DeepSeek-V4-Flash 在 siliconflow 的输入单价记录"
description: "按 Models.dev 2026-09-21 的 siliconflow 记录，deepseek-ai/DeepSeek-V4-Flash 输入 8,192、输出 1,000 个 token，基础文本费约 0.00134496 美元。这次翻旧账有个好理由，费率得看日期。"
pubDate: 2026-09-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-09-21", "source": "https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 siliconflow 的模型标识 `deepseek-ai/DeepSeek-V4-Flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.14 | 0.13 |
| 输出单价（美元 / 百万 token） | 0.28 | 0.28 |
| 上下文上限 (tokens) | 1000000 | 1000000 |
| 输出上限 (tokens) | 384000 | 384000 |

[Models.dev · 2026-09-21](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/providers/siliconflow/models/deepseek-ai/DeepSeek-V4-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/12465a3b1719412cc202a20b1d02a5f9f61672af) · [Model TOML](https://github.com/anomalyco/models.dev/blob/12465a3b1719412cc202a20b1d02a5f9f61672af/models/deepseek/deepseek-v4-flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00134496 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.13 ÷ 1,000,000 = 0.00106496` |
| 输出 | `1,000 × 0.28 ÷ 1,000,000 = 0.00028` |

按上一版的单价计算，同一次请求的费用为 0.00142688 美元。

[本月 AI 情报](/zh/ai/month/2026-09/)

## 读后有感

按 `siliconflow / deepseek-ai/DeepSeek-V4-Flash` 这份历史报价，100 次原请求共 0.134496 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.0893728 美元，少花 0.0451232 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `siliconflow / deepseek-ai/DeepSeek-V4-Flash` 的总费用控制在 0.134496 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
