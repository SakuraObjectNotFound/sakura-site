---
title: "LocateAnything 如何一次表示一个边框"
description: "LocateAnything 研究用并行方式解码框和点，把一个物体的位置当成有内部关系的几何量来处理。页面标注场景尤其容易检查这种差别。"
pubDate: 2026-05-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-26", "source": "https://arxiv.org/abs/2605.27365v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
draft: false
---

## 研究内容

LocateAnything 研究用并行方式解码框和点，把一个物体的位置当成有内部关系的几何量来处理。页面标注场景尤其容易检查这种差别。

[LocateAnything: Fast and High-Quality Vision-Language Grounding with Parallel Box Decoding · arXiv v1 · 2026-05-26](https://arxiv.org/abs/2605.27365v1)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

找一页有两个相邻小图标的截图，分别记录目标是否选中、边框是否碰到邻居、模型耗时。三个量分开记录，才能看出加快解码后改变了什么。

## 思考

同一个图标缩小一半时，边框误差该用像素还是相对尺寸描述？
