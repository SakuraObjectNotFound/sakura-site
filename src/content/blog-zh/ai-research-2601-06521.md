---
title: "BabyVision 为什么要考模型看图形"
description: "BabyVision 用基础视觉题检验多模态模型。题目把注意力放在图形关系上，方便观察模型能否真正分辨眼前的结构。"
pubDate: 2026-01-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-10", "source": "https://arxiv.org/abs/2601.06521v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
---

## 把图形转过来再问一次

在纸上画一条从圆点出发的线，配三条干扰线。让模型选出与圆点连通的端点，然后把整张图转 90 度，标签随图移动。

如果第一次答对，第二次选的仍是屏幕右上角，先检查它到底跟踪了哪条线。把猜错的端点和转动前后的位置记在一起，比单记一对一错更有用。

### 论文原文

[BabyVision: Visual Reasoning Beyond Language · arXiv v1 · 2026-01-10](https://arxiv.org/abs/2601.06521v1)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会配一组只交换两块色片位置的题，并保持题干一样。两个版本都能解释，才有理由进一步检查答案靠的是哪条视觉线索。

## 思考

如果把图上的颜色全部换成不同纹理，哪类题还应该成立？
