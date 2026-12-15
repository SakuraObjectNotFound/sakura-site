---
title: "qwen-vl-ocr 在 alibaba 的上下文上限记录"
description: "2026-11-25 的 Models.dev 给 alibaba 上的 qwen-vl-ocr 记了价。拿 5,682 个输入和 1,000 个输出 token 试算，基础文本费约 0.00055774 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
pubDate: 2026-11-26
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-25", "source": "https://github.com/anomalyco/models.dev/blob/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89/providers/alibaba/models/qwen-vl-ocr.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "alibaba"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 alibaba 的模型标识 `qwen-vl-ocr`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.07 | 0.07 |
| 输出单价（美元 / 百万 token） | 0.16 | 0.16 |
| 上下文上限 (tokens) | 34096 | 38192 |
| 输出上限 (tokens) | 4096 | 8192 |

[Models.dev · 2026-11-25](https://github.com/anomalyco/models.dev/blob/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89/providers/alibaba/models/qwen-vl-ocr.toml) · [Git](https://github.com/anomalyco/models.dev/commit/8e75f2ad9d6c7a7d91d24bbed9c0cca19efcea89)

## 这次请求花多少钱

这次请求输入 5,682 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00055774 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `5,682 × 0.07 ÷ 1,000,000 = 0.00039774` |
| 输出 | `1,000 × 0.16 ÷ 1,000,000 = 0.00016` |

按上一版的单价计算，同一次请求的费用为 0.00055774 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `alibaba / qwen-vl-ocr` 这份历史报价，100 次原请求共 0.055774 美元。把每次输入缩到 2,841 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.0394757 美元，少花 0.0162983 美元。

## 思考

假设仍发出 110 次请求，每次输入 2,841 个 token。想把 `alibaba / qwen-vl-ocr` 的总费用控制在 0.055774 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
