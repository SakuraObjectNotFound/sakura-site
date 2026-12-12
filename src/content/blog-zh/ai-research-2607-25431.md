---
title: "CodeNib 怎样让代码检索结果回到某次提交"
description: "CodeNib 为代码仓库建立词法、向量和结构视图，并把结果对应到源码范围。文件变化以后，可以检查旧索引的命中是否仍指向正确实现。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://arxiv.org/abs/2607.25431v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
draft: false
---

## 研究内容

CodeNib 为代码仓库建立词法、向量和结构视图，并把结果对应到源码范围。文件变化以后，可以检查旧索引的命中是否仍指向正确实现。

[CodeNib: A Multi-View Data System for Serving Repository Context to Coding Agents · arXiv v1 · 2026-07-28](https://arxiv.org/abs/2607.25431v1)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会把一个函数移到另一个文件，再用老名字和新路径各找一次。验收记录里写明提交号和实际命中的行，陈旧索引就有了可见症状。

## 思考

如果两种索引都找到了同名函数，用什么证据判断位置正确？
