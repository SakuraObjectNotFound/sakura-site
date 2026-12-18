---
title: "Recurloop 如何在层与 token 之间重用计算"
description: "一套权重怎么打两份工？跟 Recurloop 走一遍共享层，再沿着不同 token 看计算怎样复用。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-02", "source": "https://arxiv.org/abs/2612.03907v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

Recurloop 提出的计算分配问题有两个计数单位。一份参数可以重复使用许多次，所以先数层调用，再单独量实际耗时。

## 案例 · 同一组权重，数一数用了几次

做一个简化的记账练习。假设生成 100 个 token 时，每个位置调用同一层两次，共有 200 次层调用。改为四次后，权重仍是同一组，调用次数变成 400。

这个算例只统计调用次数。实测时固定输入和输出长度，分别记录首个 token 的等待时间与后续生成耗时，才能看出额外计算落在哪一段。

### 研究出处

[Recurloop Transformer: Superposition Across Depth and Tokens · arXiv v1 · 2026-12-02](https://arxiv.org/abs/2612.03907v1)

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

我会把参数量、每个位置经过的计算步数和生成固定长度文本的耗时分成三列。任何一列的优势，都需要另外两列帮助解释。

## 思考

在短句补全与长文续写中，哪项测量最可能需要分别报告？
