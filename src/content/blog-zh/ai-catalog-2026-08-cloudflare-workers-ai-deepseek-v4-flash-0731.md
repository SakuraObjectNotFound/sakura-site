---
title: "@cf/deepseek-ai/deepseek-v4-flash-0731 在 cloudflare-workers-ai 的上下文上限记录"
description: "一问一答，两个价签，算钱得分两行。2026-08-19 的 Models.dev 给 cloudflare-workers-ai 上的 @cf/deepseek-ai/deepseek-v4-flash-0731 记了价。拿 8,192 个输入和 1,000 个输出 token 试算，基础文本费约 0.00492448 美元。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 cloudflare-workers-ai 的模型标识 `@cf/deepseek-ai/deepseek-v4-flash-0731`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.44 | 0.44 |
| 输出单价（美元 / 百万 token） | 1.32 | 1.32 |
| 上下文上限 (tokens) | 1048576 | 1310720 |
| 输出上限 (tokens) | 1048576 | 1048576 |

[Models.dev · 2026-08-19](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml) · [Git](https://github.com/anomalyco/models.dev/commit/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf) · [Model TOML](https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/models/deepseek/deepseek-v4-flash-0731.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00492448 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.44 ÷ 1,000,000 = 0.00360448` |
| 输出 | `1,000 × 1.32 ÷ 1,000,000 = 0.00132` |

按上一版的单价计算，同一次请求的费用为 0.00492448 美元。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-flash-0731` 这份历史报价，100 次原请求共 0.492448 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.3434464 美元，少花 0.1490016 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `cloudflare-workers-ai / @cf/deepseek-ai/deepseek-v4-flash-0731` 的总费用控制在 0.492448 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
