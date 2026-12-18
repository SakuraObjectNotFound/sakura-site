---
title: "CodeNib 怎样让代码检索结果回到某次提交"
description: "代码找到了，能精确到哪次提交、哪几行？CodeNib 用词法、向量和结构三条线索把结果送回现场。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://arxiv.org/abs/2607.25431v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

CodeNib 研究怎样为编码助手提供仓库上下文。把提交号视作地址的一部分，文件搬家后才能检验旧证据。

## 案例 · 给函数换个文件

在本地示例仓库给一个金额舍入函数做索引。记下命中的提交号、路径和行号。接着把函数移到另一个文件，在原处保留一个调用。

重新检索后，分别点击定义和调用，确认每个命中打开的都是对应版本。旧链接仍能解释旧版本，当前版本的搜索应带你到新位置。

### 研究出处

[CodeNib: A Multi-View Data System for Serving Repository Context to Coding Agents · arXiv v1 · 2026-07-28](https://arxiv.org/abs/2607.25431v1)

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

我会把一个函数移到另一个文件，再用老名字和新路径各找一次。验收记录里写明提交号和实际命中的行，陈旧索引就有了可见症状。

## 思考

如果两种索引都找到了同名函数，用什么证据判断位置正确？
