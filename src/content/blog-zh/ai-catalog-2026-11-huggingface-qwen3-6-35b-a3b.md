---
title: "Qwen/Qwen3.6-35B-A3B 在 huggingface 的输入单价记录"
description: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-11-30 的 huggingface 记录，Qwen/Qwen3.6-35B-A3B 输入 8,192、输出 1,000 个 token，基础文本费约 0.001790888 美元。"
pubDate: 2026-12-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-30", "source": "https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `Qwen/Qwen3.6-35B-A3B`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.1 | 0.114 |
| 输出单价（美元 / 百万 token） | 0.89 | 0.857 |
| 上下文上限 (tokens) | 262144 | 262144 |
| 输出上限 (tokens) | 65536 | 65536 |

[Models.dev · 2026-11-30](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/providers/huggingface/models/Qwen/Qwen3.6-35B-A3B.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c271f495083ed820f92b98fc24c7bd85aca661ba) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c271f495083ed820f92b98fc24c7bd85aca661ba/models/alibaba/qwen3.6-35b-a3b.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.001790888 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.114 ÷ 1,000,000 = 0.000933888` |
| 输出 | `1,000 × 0.857 ÷ 1,000,000 = 0.000857` |

按上一版的单价计算，同一次请求的费用为 0.0017092 美元。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

按 `huggingface / Qwen/Qwen3.6-35B-A3B` 这份历史报价，100 次原请求共 0.1790888 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.14563384 美元，少花 0.03345496 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / Qwen/Qwen3.6-35B-A3B` 的总费用控制在 0.1790888 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
