---
title: "stepfun-ai/Step-3.5-Flash 在 siliconflow 的输出上限记录"
description: "2026-10-21 的 Models.dev 记录列出了 stepfun-ai/Step-3.5-Flash 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0011192 美元。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-21", "source": "https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/providers/siliconflow/models/stepfun-ai/Step-3.5-Flash.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "siliconflow"]
featured: false
draft: false
---

## 对照这个版本的字段

这条记录对应 siliconflow 的模型标识 `stepfun-ai/Step-3.5-Flash`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 0.1 | 0.1 |
| 输出单价（美元 / 百万 token） | 0.3 | 0.3 |
| 上下文上限 (tokens) | 262000 | 262000 |
| 输出上限 (tokens) | 262000 | 66000 |

[Models.dev · 2026-10-21](https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/providers/siliconflow/models/stepfun-ai/Step-3.5-Flash.toml) · [Git](https://github.com/anomalyco/models.dev/commit/b22b74dbd7603910828a2940aa7462b36de71e31) · [Model TOML](https://github.com/anomalyco/models.dev/blob/b22b74dbd7603910828a2940aa7462b36de71e31/models/stepfun/step-3.5-flash.toml)

## 拿一笔文本请求复算

假定输入 8,192 个普通文本 token，生成 1,000 个文本 token。两项分别按百万 token 折算，合计 0.0011192 美元。用同一组用量代入前一份记录，结果为 0.0011192 美元。账单还可能包含工具、缓存或分档费用，本例只算基础文本两项。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

我会把 输出上限的测试边界从 262000 调到 66000，同时保留原边界作为回归样例。

## 思考

已有请求日志里，哪一条最接近本次调整的边界？
