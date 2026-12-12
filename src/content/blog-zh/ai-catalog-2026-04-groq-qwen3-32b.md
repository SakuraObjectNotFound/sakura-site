---
title: "qwen/qwen3-32b 在 groq 的输出上限记录"
description: "2026-04-02 的 Models.dev 记录列出了 qwen/qwen3-32b 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00296568 美元。"
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "groq"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 groq 的模型标识 `qwen/qwen3-32b`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.29 | 0.29 |
| 输出单价（美元 / 百万 token） | 0.59 | 0.59 |
| 上下文上限 (tokens) | 131072 | 131072 |
| 输出上限 (tokens) | 16384 | 40960 |

[Models.dev · 2026-04-02](https://github.com/anomalyco/models.dev/blob/ad3305bc084006a87b469102eee7e3596f5c2838/providers/groq/models/qwen/qwen3-32b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ad3305bc084006a87b469102eee7e3596f5c2838)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00296568 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.29 ÷ 1,000,000 = 0.00237568` |
| 输出 | `1,000 × 0.59 ÷ 1,000,000 = 0.00059` |

按上一版的单价计算，同一次请求的费用为 0.00296568 美元。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

按 `groq / qwen/qwen3-32b` 这份历史报价，100 次原请求共 0.296568 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.1955624 美元，少花 0.1010056 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `groq / qwen/qwen3-32b` 的总费用控制在 0.296568 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
