---
title: "zai-org/GLM-5.2 在 togetherai 的输出单价记录"
description: "把长串的零排整齐，就知道一次调用值多少。按 Models.dev 2026-06-26 的 togetherai 记录，zai-org/GLM-5.2 输入 8,192、输出 1,000 个 token，基础文本费约 0.0158688 美元。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-26", "source": "https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/providers/togetherai/models/zai-org/GLM-5.2.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "togetherai"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 togetherai 的模型标识 `zai-org/GLM-5.2`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 1.4 |
| 输出单价（美元 / 百万 token） | 4.4 |
| 上下文上限 (tokens) | 262144 |
| 输出上限 (tokens) | 164000 |

[Models.dev · 2026-06-26](https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/providers/togetherai/models/zai-org/GLM-5.2.toml) · [Git](https://github.com/anomalyco/models.dev/commit/4f6ec245022a3af781310dcf6c29e033e0578bae) · [Model TOML](https://github.com/anomalyco/models.dev/blob/4f6ec245022a3af781310dcf6c29e033e0578bae/models/zhipuai/glm-5.2.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.0158688 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 1.4 ÷ 1,000,000 = 0.0114688` |
| 输出 | `1,000 × 4.4 ÷ 1,000,000 = 0.0044` |

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

按 `togetherai / zai-org/GLM-5.2` 这份历史报价，100 次原请求共 1.58688 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 1.114784 美元，少花 0.472096 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `togetherai / zai-org/GLM-5.2` 的总费用控制在 1.58688 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
