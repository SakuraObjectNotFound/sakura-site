---
title: "Recurloop 如何在层与 token 之间重用计算"
description: "Recurloop 研究两种权重复用方向：在处理一个 token 时重复经过共享层，以及把状态传到后续位置。参数量之外，比较时还需要写出推理做了多少计算。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://arxiv.org/abs/2612.03907v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
draft: false
---

## 研究内容

Recurloop 研究两种权重复用方向：在处理一个 token 时重复经过共享层，以及把状态传到后续位置。参数量之外，比较时还需要写出推理做了多少计算。

[Recurloop Transformer: Superposition Across Depth and Tokens · arXiv v1 · 2026-12-02](https://arxiv.org/abs/2612.03907v1)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会把参数量、每个位置经过的计算步数和生成固定长度文本的耗时分成三列。任何一列的优势，都需要另外两列帮助解释。

## 思考

在短句补全与长文续写中，哪项测量最可能需要分别报告？
