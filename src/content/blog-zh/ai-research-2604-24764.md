---
title: "World-R1 把几何一致性带入视频训练"
description: "镜头转了半圈，桌腿怎么少了一条？看 World-R1 怎样把三维结构的一致性带进视频训练。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-27", "source": "https://arxiv.org/abs/2604.24764v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

World-R1 关注视频里的空间约束。镜头回到出发点时，把杯把和桌边两个参照物一起对齐，能排除一部分相机偏移。

## 案例 · 绕杯子走一圈

在杯把正对镜头时做个标记，让镜头沿桌边绕一周。挑出杯把消失前、重新露出时和回到起点的三帧，按拍摄顺序排开。

记录杯把接在杯身的高度、开口方向和数量。正面看起来合理的杯子，可能在遮挡后多出一个把手。这样的错位尤其值得回看中间几帧。

### 研究出处

[World-R1: Reinforcing 3D Constraints for Text-to-Video Generation · arXiv v1 · 2026-04-27](https://arxiv.org/abs/2604.24764v1)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会拿一只有侧面把手的杯子做镜头脚本，在转到背面前后核对把手的位置与遮挡次序。逐帧挑一张漂亮图容易漏掉这个问题。

## 思考

怎样区分真正的几何错误与反光造成的错觉？
