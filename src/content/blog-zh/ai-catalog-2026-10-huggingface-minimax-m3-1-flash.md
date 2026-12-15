---
title: "MiniMaxAI/MiniMax-M3.1-Flash 在 huggingface 的输出单价记录"
description: "请模型读一摞材料，再交一页作业，得备多少零钱？2026-10-26 的 Models.dev 给 huggingface 上的 MiniMaxAI/MiniMax-M3.1-Flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.0018288 美元。"
pubDate: 2026-10-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-26", "source": "https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `MiniMaxAI/MiniMax-M3.1-Flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.15 |
| 输出单价（美元 / 百万 token） | 0.6 |
| 上下文上限 (tokens) | 1000000 |
| 输出上限 (tokens) | 512000 |

[Models.dev · 2026-10-26](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/providers/huggingface/models/MiniMaxAI/MiniMax-M3.1-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/0c7d956dbce18ce94129c784451719b8f83ed235) · [Model TOML](https://github.com/anomalyco/models.dev/blob/0c7d956dbce18ce94129c784451719b8f83ed235/models/minimax/MiniMax-M3.1-Flash.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0018288 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.15 ÷ 1,000,000 = 0.0012288` |
| 输出 | `1,000 × 0.6 ÷ 1,000,000 = 0.0006` |

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

按 `huggingface / MiniMaxAI/MiniMax-M3.1-Flash` 这份历史报价，100 次原请求共 0.18288 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.133584 美元，少花 0.049296 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / MiniMaxAI/MiniMax-M3.1-Flash` 的总费用控制在 0.18288 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
