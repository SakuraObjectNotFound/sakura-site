---
title: "voxtral-small-latest 在 mistral 的输入单价记录"
description: "2026-08-02 的 Models.dev 记录列出了 voxtral-small-latest 的文本费率和长度上限。按 5,333 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0008333 美元。"
pubDate: 2026-08-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-02", "source": "https://github.com/anomalyco/models.dev/blob/44fecad3ace80862e634faeed501c71159a7d182/providers/mistral/models/voxtral-small-latest.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "mistral"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 mistral 的模型标识 `voxtral-small-latest`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.1 |
| 输出单价（美元 / 百万 token） | 0.3 |
| 上下文上限 (tokens) | 32000 |
| 输出上限 (tokens) | 32000 |

[Models.dev · 2026-08-02](https://github.com/anomalyco/models.dev/blob/44fecad3ace80862e634faeed501c71159a7d182/providers/mistral/models/voxtral-small-latest.toml) · [Git](https://github.com/anomalyco/models.dev/commit/44fecad3ace80862e634faeed501c71159a7d182)

## 这次请求花多少钱

这次请求输入 5,333 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0008333 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `5,333 × 0.1 ÷ 1,000,000 = 0.0005333` |
| 输出 | `1,000 × 0.3 ÷ 1,000,000 = 0.0003` |

复核账单时，工具调用、缓存和阶梯计价要单独计算。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.0003 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

把这批请求的输入量改为 10,666，保持输出不变，哪一项费用会变化？
