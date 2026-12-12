---
title: "gemini-3.1-flash-image-preview 在 google 的上下文上限记录"
description: "2026-05-20 的 Models.dev 记录列出了 gemini-3.1-flash-image-preview 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.064096 美元。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/02e452c2e892ddf631393d9d1afa7da0711968ac/providers/google/models/gemini-3.1-flash-image-preview.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "google"]
featured: false
draft: false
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

## 拿一笔文本请求复算

假定输入 8,192 个普通文本 token，生成 1,000 个文本 token。两项分别按百万 token 折算，合计 0.064096 美元。用同一组用量代入前一份记录，结果为 0.064096 美元。账单还可能包含工具、缓存或分档费用，本例只算基础文本两项。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

我会把 上下文上限的测试边界从 131072 调到 65536，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
