---
title: "voxtral-small-latest 在 mistral 的输入单价记录"
description: "这次翻旧账有个好理由，费率得看日期。2026-08-02 的 Models.dev 给 mistral 上的 voxtral-small-latest 记了价。拿 5,333 个输入和 1,000 个输出 token 试算，基础文本费约 0.0008333 美元。"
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

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `mistral / voxtral-small-latest` 这份历史报价，100 次原请求共 0.08333 美元。把每次输入缩到 2,666 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.062326 美元，少花 0.021004 美元。

## 思考

假设仍发出 110 次请求，每次输入 2,666 个 token。想把 `mistral / voxtral-small-latest` 的总费用控制在 0.08333 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
