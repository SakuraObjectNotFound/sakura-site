---
title: "sonar-pro 在 perplexity 的输出单价记录"
description: "2026-02-17 的 Models.dev 给 perplexity 上的 sonar-pro 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.039576 美元。把长串的零排整齐，就知道一次调用值多少。"
pubDate: 2026-02-18
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-17", "source": "https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/perplexity/models/sonar-pro.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "perplexity"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 perplexity 的模型标识 `sonar-pro`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 3 |
| 输出单价（美元 / 百万 token） | 15 |
| 上下文上限 (tokens) | 200000 |
| 输出上限 (tokens) | 8192 |

[Models.dev · 2026-02-17](https://github.com/anomalyco/models.dev/blob/128c9ec4696d6afee46f986d2ab43980157dcd9d/providers/perplexity/models/sonar-pro.toml) · [Git](https://github.com/anomalyco/models.dev/commit/128c9ec4696d6afee46f986d2ab43980157dcd9d)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.039576 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 3 ÷ 1,000,000 = 0.024576` |
| 输出 | `1,000 × 15 ÷ 1,000,000 = 0.015` |

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

按 `perplexity / sonar-pro` 这份历史报价，100 次原请求共 3.9576 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 3.00168 美元，少花 0.95592 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `perplexity / sonar-pro` 的总费用控制在 3.9576 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
