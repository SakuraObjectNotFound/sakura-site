---
title: "Qwen/Qwen4-Max 在 togetherai 的输入单价记录"
description: "按 Models.dev 2026-11-24 的 togetherai 记录，Qwen/Qwen4-Max 输入 8,192、输出 1,000 个 token，基础文本费约 0.016788 美元。请模型读一摞材料，再交一页作业，得备多少零钱？"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 togetherai 的模型标识 `Qwen/Qwen4-Max`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.05 | 1.5 |
| 输出单价（美元 / 百万 token） | 3.15 | 4.5 |
| 上下文上限 (tokens) | 1000000 | 1000000 |
| 输出上限 (tokens) | 262144 | 262144 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c36930455d7aa4753c45405c0800371c112e42ad) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/models/alibaba/qwen4-max.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.016788 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.5 ÷ 1,000,000 = 0.012288` |
| 输出 | `1,000 × 4.5 ÷ 1,000,000 = 0.0045` |

按上一版的单价计算，同一次请求的费用为 0.0117516 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `togetherai / Qwen/Qwen4-Max` 这份历史报价，100 次原请求共 1.6788 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.17084 美元，少花 0.50796 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `togetherai / Qwen/Qwen4-Max` 的总费用控制在 1.6788 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
