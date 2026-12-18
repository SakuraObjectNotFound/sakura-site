---
title: "PaCA 微调时怎样核对哪些列在更新"
description: "这次微调只叫了几列来上班。用 PEFT 0.22.0 的 PaCA 看看被点名的列到底动了没有。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/huggingface/peft/releases/tag/v0.22.0", "publisher": "peft"}
tags: ["AI News", "peft"]
featured: false
draft: false
---

11 月 19 日的 PEFT 0.22.0 增加了 PaCA，可选择预训练权重的一部分输入列进行适配。做实验时，实际更新位置与内存测量是两条需要分别保留的证据。

## 计算每列权重的变化

在小模型上固定随机种子、目标层和选列预算。保存一步训练前后的目标矩阵，按列统计变化，再用相同批量与序列长度记录峰值显存。复用同一批输入做基准。

保留更新前后同一层权重的差值。按列求绝对值之和时，冻结列应保持零，选中列则可能因梯度为零而没有变化。

## 资料与延伸阅读
- [2026-11-19 · peft v0.22.0](https://github.com/huggingface/peft/releases/tag/v0.22.0)
- [把提示词缓存命中记到哪一次请求](/zh/blog/ai-release-langchain4j-1-22-0/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
如果两组实验连选列都不同，单次结果很难解释。保留种子和实际列索引比只写百分比更容易复核。

## 思考
多个种子下，哪些列反复被选中，指标变化又是否稳定？
