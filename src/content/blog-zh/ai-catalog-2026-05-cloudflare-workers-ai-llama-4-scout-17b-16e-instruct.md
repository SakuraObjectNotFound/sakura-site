---
title: "@cf/meta/llama-4-scout-17b-16e-instruct 在 cloudflare-workers-ai 的上下文上限记录"
description: "一句“再详细点”，会让账单的哪一栏长高？按 Models.dev 2026-05-20 的 cloudflare-workers-ai 记录，@cf/meta/llama-4-scout-17b-16e-instruct 输入 8,192、输出 1,000 个 token，基础文本费约 0.00306184 美元。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/meta/llama-4-scout-17b-16e-instruct.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 cloudflare-workers-ai 的模型标识 `@cf/meta/llama-4-scout-17b-16e-instruct`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.27 | 0.27 |
| 输出单价（美元 / 百万 token） | 0.85 | 0.85 |
| 上下文上限 (tokens) | 128000 | 131000 |
| 输出上限 (tokens) | 16384 | 16384 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/meta/llama-4-scout-17b-16e-instruct.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00306184 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.27 ÷ 1,000,000 = 0.00221184` |
| 输出 | `1,000 × 0.85 ÷ 1,000,000 = 0.00085` |

按上一版的单价计算，同一次请求的费用为 0.00306184 美元。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

按 `cloudflare-workers-ai / @cf/meta/llama-4-scout-17b-16e-instruct` 这份历史报价，100 次原请求共 0.306184 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.2151512 美元，少花 0.0910328 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `cloudflare-workers-ai / @cf/meta/llama-4-scout-17b-16e-instruct` 的总费用控制在 0.306184 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
