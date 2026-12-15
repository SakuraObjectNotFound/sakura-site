---
title: "gemini-3.1-flash-image-preview 在 google 的上下文上限记录"
description: "回答按千算，提问也要过秤。2026-05-20 的 Models.dev 给 google 上的 gemini-3.1-flash-image-preview 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.064096 美元。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 google 的模型标识 `gemini-3.1-flash-image-preview`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.5 | 0.5 |
| 输出单价（美元 / 百万 token） | 60 | 60 |
| 上下文上限 (tokens) | 131072 | 65536 |
| 输出上限 (tokens) | 32768 | 65536 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml) · [Git](https://github.com/anomalyco/models.dev/commit/02e452c2e892ddf631393d9d1afa7da0711968ac)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.064096 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.5 ÷ 1,000,000 = 0.004096` |
| 输出 | `1,000 × 60 ÷ 1,000,000 = 0.06` |

按上一版的单价计算，同一次请求的费用为 0.064096 美元。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

按 `google / gemini-3.1-flash-image-preview` 这份历史报价，100 次原请求共 6.4096 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，若还要完整重试 10 次，110 次合计要花 6.82528 美元，多花 0.41568 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `google / gemini-3.1-flash-image-preview` 的总费用控制在 6.4096 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
