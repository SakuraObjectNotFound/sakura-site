---
title: "@cf/zai-org/glm-4.7-flash 在 cloudflare-workers-ai 的输入单价记录"
description: "2026-05-20 的 Models.dev 给 cloudflare-workers-ai 上的 @cf/zai-org/glm-4.7-flash 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.000895616 美元。小数点后面住着几位房客？"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/zai-org/glm-4.7-flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 cloudflare-workers-ai 的模型标识 `@cf/zai-org/glm-4.7-flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.06 | 0.0605 |
| 输出单价（美元 / 百万 token） | 0.4 | 0.4 |
| 上下文上限 (tokens) | 131072 | 131072 |
| 输出上限 (tokens) | 131072 | 131072 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/zai-org/glm-4.7-flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.000895616 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.0605 ÷ 1,000,000 = 0.000495616` |
| 输出 | `1,000 × 0.4 ÷ 1,000,000 = 0.0004` |

按上一版的单价计算，同一次请求的费用为 0.00089152 美元。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

按 `cloudflare-workers-ai / @cf/zai-org/glm-4.7-flash` 这份历史报价，100 次原请求共 0.0895616 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.07125888 美元，少花 0.01830272 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `cloudflare-workers-ai / @cf/zai-org/glm-4.7-flash` 的总费用控制在 0.0895616 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
