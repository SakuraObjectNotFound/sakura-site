---
title: "PaCA 微调时怎样核对哪些列在更新"
description: "11 月 19 日的 PEFT 0.22.0 增加了 PaCA，可选择预训练权重的一部分输入列进行适配。做实验时，实际更新位置与内存测量是两条需要分别保留的证据。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-19", "source": "https://github.com/huggingface/peft/releases/tag/v0.22.0", "publisher": "peft"}
tags: ["AI News", "peft"]
featured: false
draft: false
---

资料归档日为 2026-11-20，本文首次发布于 2026-12-12。

## 这次发布改了什么
11 月 19 日的 PEFT 0.22.0 增加了 PaCA，可选择预训练权重的一部分输入列进行适配。做实验时，实际更新位置与内存测量是两条需要分别保留的证据。

## 在自己的项目里怎样验证
在小模型上固定随机种子、目标层和选列预算。保存一步训练前后的目标矩阵，按列统计变化，再用相同批量与序列长度记录峰值显存。复用同一批输入做基准。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-11-19 · peft v0.22.0](https://github.com/huggingface/peft/releases/tag/v0.22.0)
- [把提示词缓存命中记到哪一次请求](/zh/blog/ai-release-langchain4j-1-22-0/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
如果两组实验连选列都不同，单次结果很难解释。保留种子和实际列索引比只写百分比更容易复核。

## 思考
多个种子下，哪些列反复被选中，指标变化又是否稳定？
