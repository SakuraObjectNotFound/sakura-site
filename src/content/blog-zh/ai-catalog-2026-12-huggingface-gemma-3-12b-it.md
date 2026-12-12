---
title: "google/gemma-3-12b-it 在 huggingface 的输入单价记录"
description: "2026-12-01 的 Models.dev 记录列出了 google/gemma-3-12b-it 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0005596 美元。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-01", "source": "https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/providers/huggingface/models/google/gemma-3-12b-it.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `google/gemma-3-12b-it`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.35 | 0.05 |
| 输出单价（美元 / 百万 token） | 0.45 | 0.15 |
| 上下文上限 (tokens) | 131072 | 131072 |
| 输出上限 (tokens) | 131072 | 131072 |

[Models.dev · 2026-12-01](https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/providers/huggingface/models/google/gemma-3-12b-it.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b2131bde438e0f13cd9d4ed7bbe88dab21c334d0/models/google/gemma-3-12b-it.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0005596 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.05 ÷ 1,000,000 = 0.0004096` |
| 输出 | `1,000 × 0.15 ÷ 1,000,000 = 0.00015` |

按上一版的单价计算，同一次请求的费用为 0.0033172 美元。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

按 `huggingface / google/gemma-3-12b-it` 这份历史报价，100 次原请求共 0.05596 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.039028 美元，少花 0.016932 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / google/gemma-3-12b-it` 的总费用控制在 0.05596 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
