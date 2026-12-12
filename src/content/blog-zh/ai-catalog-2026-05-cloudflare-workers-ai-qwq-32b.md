---
title: "@cf/qwen/qwq-32b 在 cloudflare-workers-ai 的输入单价记录"
description: "2026-05-20 的 Models.dev 记录列出了 @cf/qwen/qwq-32b 的文本费率和长度上限。按 4,000 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00364 美元。"
pubDate: 2026-05-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-20", "source": "https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/qwen/qwq-32b.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
---

## 对照这个版本的字段

这条记录对应 cloudflare-workers-ai 的模型标识 `@cf/qwen/qwq-32b`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.66 |
| 输出单价（美元 / 百万 token） | 1 |
| 上下文上限 (tokens) | 24000 |
| 输出上限 (tokens) | 24000 |

[Models.dev · 2026-05-20](https://github.com/anomalyco/models.dev/blob/5fdcea6b361d67249018f2827da9b7e6bfbd9926/providers/cloudflare-workers-ai/models/%40cf/qwen/qwq-32b.toml) · [Git](https://github.com/anomalyco/models.dev/commit/5fdcea6b361d67249018f2827da9b7e6bfbd9926)

## 拿一笔文本请求复算

假定输入 4,000 个普通文本 token，生成 1,000 个文本 token。两项分别按百万 token 折算，合计 0.00364 美元。账单还可能包含工具、缓存或分档费用，本例只算基础文本两项。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.001 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

把这批请求的输入量改为 8,000，保持输出不变，哪一项费用会变化？
