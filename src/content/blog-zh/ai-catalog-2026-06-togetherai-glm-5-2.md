---
title: "zai-org/GLM-5.2 在 togetherai 的输出单价记录"
description: "2026-06-26 的 Models.dev 记录列出了 zai-org/GLM-5.2 的文本费率和长度上限。按 8,192 个输入 token、1,000 个输出 token 复算一次请求，基础文本费用约为 0.0158688 美元。"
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

复核账单时，工具调用、缓存和阶梯计价要单独计算。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

若答复再多写 1,000 个 token，同一份记录给出的额外文本费用是 0.0044 美元。做摘要时，我会先测读者真正需要的输出长度。

## 思考

把这批请求的输入量改为 16,384，保持输出不变，哪一项费用会变化？
