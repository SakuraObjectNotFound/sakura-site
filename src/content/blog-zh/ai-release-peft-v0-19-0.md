---
title: "GraLoRA 的分块适配该怎样做对照"
description: "4 月 14 日的 PEFT 0.19.0 加入 GraLoRA，在基础权重的较小分块上做低秩适配。比较时，同一个秩值可能对应不同的可训练参数预算。"
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-14", "source": "https://github.com/huggingface/peft/releases/tag/v0.19.0", "publisher": "peft"}
tags: ["AI News", "peft"]
featured: false
draft: false
---

资料归档日为 2026-04-15，本文首次发布于 2026-12-12。

## 这次发布改了什么
4 月 14 日的 PEFT 0.19.0 加入 GraLoRA，在基础权重的较小分块上做低秩适配。比较时，同一个秩值可能对应不同的可训练参数预算。

## 在自己的项目里怎样验证
固定底模、训练样本顺序和词元预算。先列每个目标矩阵的尺寸、分块方式与训练参数总数，再做同参数预算的比较。另存峰值显存和每秒训练词元。

这是为本篇设计的升级验收练习。结果需以你使用的模型、依赖和设备为准。

## 资料与延伸阅读
- [2026-04-14 · peft v0.19.0](https://github.com/huggingface/peft/releases/tag/v0.19.0)
- [ONNX Opset 26 中怎样检查整数除法](/zh/blog/ai-release-onnx-v1-21-0/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
一个验证集分数无法标出额外容量来自哪里。我会先看拆块后实际训练了哪些矩阵，再决定是否为更高秩付费。

## 思考
预算只能固定一项时，你会优先固定参数量、训练时间还是总词元？
