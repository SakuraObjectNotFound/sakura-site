---
title: "zai-org/GLM-5.2-Fast 在 baseten 的输出上限记录"
description: "2026-07-28 的 Models.dev 记录列出了 zai-org/GLM-5.2-Fast 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0238032 美元。"
pubDate: 2026-07-29
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/providers/baseten/models/zai-org/GLM-5.2-Fast.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "baseten"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 baseten 的模型标识 `zai-org/GLM-5.2-Fast`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 2.1 | 2.1 |
| 输出单价（美元 / 百万 token） | 6.6 | 6.6 |
| 上下文上限 (tokens) | 524288 | 524288 |
| 输出上限 (tokens) | 524288 | 262144 |

[Models.dev · 2026-07-28](https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/providers/baseten/models/zai-org/GLM-5.2-Fast.toml) · [Git](https://github.com/anomalyco/models.dev/commit/efb5d8ea0dc0904edd1f1f113348bb07774a2e79) · [Model TOML](https://github.com/anomalyco/models.dev/blob/efb5d8ea0dc0904edd1f1f113348bb07774a2e79/models/zhipuai/glm-5.2.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0238032 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 2.1 ÷ 1,000,000 = 0.0172032` |
| 输出 | `1,000 × 6.6 ÷ 1,000,000 = 0.0066` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

按上一版的单价计算，同一次请求的费用为 0.0238032 美元。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会把 输出上限的测试边界从 524288 调到 262144，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
