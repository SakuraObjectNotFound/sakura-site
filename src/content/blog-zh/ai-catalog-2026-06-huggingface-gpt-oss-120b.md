---
title: "openai/gpt-oss-120b 在 huggingface 的输入单价记录"
description: "输出单价抢镜，别让输入悄悄溜出账本。按 Models.dev 2026-06-28 的 huggingface 记录，openai/gpt-oss-120b 输入 8,192、输出 1,000 个 token，基础文本费约 0.002738 美元。"
pubDate: 2026-06-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-28", "source": "https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `openai/gpt-oss-120b`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.25 |
| 输出单价（美元 / 百万 token） | 0.69 |
| 上下文上限 (tokens) | 131072 |
| 输出上限 (tokens) | 32768 |

[Models.dev · 2026-06-28](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/providers/huggingface/models/openai/gpt-oss-120b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/06586c19921beb62fbce1a500447a5e9bc85a9c4) · [Model TOML](https://github.com/anomalyco/models.dev/blob/06586c19921beb62fbce1a500447a5e9bc85a9c4/models/openai/gpt-oss-120b.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.002738 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.25 ÷ 1,000,000 = 0.002048` |
| 输出 | `1,000 × 0.69 ÷ 1,000,000 = 0.00069` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `huggingface / openai/gpt-oss-120b` 这份历史报价，100 次原请求共 0.2738 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.18854 美元，少花 0.08526 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / openai/gpt-oss-120b` 的总费用控制在 0.2738 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
