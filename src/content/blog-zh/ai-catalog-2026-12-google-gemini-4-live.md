---
title: "gemini-4-live 在 google 的输出单价记录"
description: "2026-12-03 的 Models.dev 给 google 上的 gemini-4-live 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.010644 美元。这次翻旧账有个好理由，费率得看日期。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-03", "source": "https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 google 的模型标识 `gemini-4-live`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.75 |
| 输出单价（美元 / 百万 token） | 4.5 |
| 上下文上限 (tokens) | 131072 |
| 输出上限 (tokens) | 65536 |

[Models.dev · 2026-12-03](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/providers/google/models/gemini-4-live.toml) · [Git](https://github.com/anomalyco/models.dev/commit/a52a4d07ed9fe7a72a170575bc80230147982ae4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/a52a4d07ed9fe7a72a170575bc80230147982ae4/models/google/gemini-4-live.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.010644 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.75 ÷ 1,000,000 = 0.006144` |
| 输出 | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

按 `google / gemini-4-live` 这份历史报价，100 次原请求共 1.0644 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.83292 美元，少花 0.23148 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `google / gemini-4-live` 的总费用控制在 1.0644 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
