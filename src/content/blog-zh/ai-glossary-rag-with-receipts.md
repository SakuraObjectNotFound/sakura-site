---
title: "RAG 怎样把一条答复连回原文"
description: "给一句回答查户口。沿着 RAG 找到取回的段落，再读一遍，看原文到底认不认这句话。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
---

## 用例

练习里只有两份场馆公告。旧版写周一闭馆，刚生效的新版写周一上午开放。保存命中的公告编号、版本和原句，再要求助手回答周一上午能否入馆。若命中旧版，先查资料索引；若命中新版却答错，检查提示与回答环节。

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我喜欢在调试记录里并排放两列：模型看见的句子、读者看见的句子。这样“答错了”能变成一个具体问题。

## 思考

如果两份公告同时生效，覆盖的是不同场馆，检索还需要哪个字段？
