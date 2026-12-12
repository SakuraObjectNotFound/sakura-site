---
title: "Qwen/Qwen4-Max 在 togetherai 的输入单价记录"
description: "2026-11-24 的 Models.dev 记录列出了 Qwen/Qwen4-Max 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.016788 美元。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
---

## 对照这个版本的字段

这条记录对应 togetherai 的模型标识 `Qwen/Qwen4-Max`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 前一份记录 | 本次记录 |
|---|---|---|
| 输入单价（美元 / 百万 token） | 1.05 | 1.5 |
| 输出单价（美元 / 百万 token） | 3.15 | 4.5 |
| 上下文上限 (tokens) | 1000000 | 1000000 |
| 输出上限 (tokens) | 262144 | 262144 |

[Models.dev · 2026-11-24](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/providers/togetherai/models/Qwen/Qwen4-Max.toml) · [Git](https://github.com/anomalyco/models.dev/commit/c36930455d7aa4753c45405c0800371c112e42ad) · [Model TOML](https://github.com/anomalyco/models.dev/blob/c36930455d7aa4753c45405c0800371c112e42ad/models/alibaba/qwen4-max.toml)

## 拿一笔文本请求复算

假定输入 8,192 个普通文本 token，生成 1,000 个文本 token。两项分别按百万 token 折算，合计 0.016788 美元。用同一组用量代入前一份记录，结果为 0.0117516 美元。账单还可能包含工具、缓存或分档费用，本例只算基础文本两项。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.0045 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

把这批请求的输入量改为 16,384，保持输出不变，哪一项费用会变化？
