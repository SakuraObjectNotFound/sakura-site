---
title: "@cf/deepseek-ai/deepseek-v4-pro-0813 在 cloudflare-workers-ai 的输入单价记录"
description: "输出单价抢镜，别让输入悄悄溜出账本。按 Models.dev 2026-08-14 的 cloudflare-workers-ai 记录，@cf/deepseek-ai/deepseek-v4-pro-0813 输入 8,192、输出 1,000 个 token，基础文本费约 0.01477344 美元。"
pubDate: 2026-08-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-14", "source": "https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-pro-0813.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 cloudflare-workers-ai 的模型标识 `@cf/deepseek-ai/deepseek-v4-pro-0813`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.32 |
| 输出单价（美元 / 百万 token） | 3.96 |
| 上下文上限 (tokens) | 1048576 |
| 输出上限 (tokens) | 1048576 |

[Models.dev · 2026-08-14](https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-pro-0813.toml) · [Git](https://github.com/anomalyco/models.dev/commit/1f3b0475c9740e95d83eecabba19a4bd72f9fb65) · [Model TOML](https://github.com/anomalyco/models.dev/blob/1f3b0475c9740e95d83eecabba19a4bd72f9fb65/models/deepseek/deepseek-v4-pro-0813.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.01477344 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.32 ÷ 1,000,000 = 0.01081344` |
| 输出 | `1,000 × 3.96 ÷ 1,000,000 = 0.00396` |

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-pro-0813` 这份历史报价，100 次原请求共 1.477344 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.0303392 美元，少花 0.4470048 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-pro-0813` 的总费用控制在 1.477344 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
