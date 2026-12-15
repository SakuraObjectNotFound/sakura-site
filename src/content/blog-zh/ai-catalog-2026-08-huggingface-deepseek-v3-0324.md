---
title: "deepseek-ai/DeepSeek-V3-0324 在 huggingface 的输出单价记录"
description: "这份样例的输入比回答长，贵的也一定是它吗？按 Models.dev 2026-08-13 的 huggingface 记录，deepseek-ai/DeepSeek-V3-0324 输入 8,192、输出 1,000 个 token，基础文本费约 0.00333184 美元。"
pubDate: 2026-08-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-13", "source": "https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/providers/huggingface/models/deepseek-ai/DeepSeek-V3-0324.toml", "publisher": "Models.dev"}
tags: ["AI News", "Model Catalog", "huggingface"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 对照这个版本的字段

这条记录对应 huggingface 的模型标识 `deepseek-ai/DeepSeek-V3-0324`。日期取自模型目录的提交，价格与上限按当次记录解释。

| 字段 | 本次记录 |
|---|---|
| 输入单价（美元 / 百万 token） | 0.27 |
| 输出单价（美元 / 百万 token） | 1.12 |
| 上下文上限 (tokens) | 163840 |
| 输出上限 (tokens) | 163840 |

[Models.dev · 2026-08-13](https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/providers/huggingface/models/deepseek-ai/DeepSeek-V3-0324.toml) · [Git](https://github.com/anomalyco/models.dev/commit/e7ff2fb1626c5efb425227ba00ffd1c2137400fe) · [Model TOML](https://github.com/anomalyco/models.dev/blob/e7ff2fb1626c5efb425227ba00ffd1c2137400fe/models/deepseek/deepseek-v3-0324.toml)

## 这次请求花多少钱

这次请求输入 8,192 个未命中缓存的文本 token，输出 1,000 个。按表中的历史单价，两项合计 **0.00333184 美元**。

| 计费项 | 计算过程（美元） |
|---|---|
| 输入 | `8,192 × 0.27 ÷ 1,000,000 = 0.00221184` |
| 输出 | `1,000 × 1.12 ÷ 1,000,000 = 0.00112` |

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

按 `huggingface / deepseek-ai/DeepSeek-V3-0324` 这份历史报价，100 次原请求共 0.333184 美元。把每次输入缩到 4,096 个 token，输出仍为 1,000 个，即使另有 10 次完整重试，110 次合计也只需 0.2448512 美元，少花 0.0883328 美元。

## 思考

假设仍发出 110 次请求，每次输入 4,096 个 token。想把 `huggingface / deepseek-ai/DeepSeek-V3-0324` 的总费用控制在 0.333184 美元以内，平均每次最多能输出多少个完整 token？还要考虑表里哪项上限？
