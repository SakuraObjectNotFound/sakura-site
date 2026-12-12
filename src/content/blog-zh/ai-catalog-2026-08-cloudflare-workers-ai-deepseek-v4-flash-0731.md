---
title: "@cf/deepseek-ai/deepseek-v4-flash-0731 在 cloudflare-workers-ai 的上下文上限记录"
description: "2026-08-19 的 Models.dev 记录列出了 @cf/deepseek-ai/deepseek-v4-flash-0731 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.00492448 美元。"
pubDate: 2026-08-20
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-19", "source": "https://github.com/anomalyco/models.dev/blob/ab6c64dc8917261cd504c1c52d94c7de6f5b20bf/providers/cloudflare-workers-ai/models/%40cf/deepseek-ai/deepseek-v4-flash-0731.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "cloudflare-workers-ai"]
featured: false
draft: false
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

## 拿一笔文本请求复算

假定输入 8,192 个普通文本 token，生成 1,000 个文本 token。两项分别按百万 token 折算，合计 0.00492448 美元。用同一组用量代入前一份记录，结果为 0.00492448 美元。账单还可能包含工具、缓存或分档费用，本例只算基础文本两项。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会把 上下文上限的测试边界从 1048576 调到 1310720，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
