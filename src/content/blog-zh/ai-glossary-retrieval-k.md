---
title: "检索里的 k 究竟数什么"
description: "两段证据已经到场，k 从 2 调到 4 又请来了谁？看看多出来的上下文里，有几位只是来凑热闹。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
---

## 用例

假定排在前四的段落依次是旧价目表、现行运费、公司简介、偏远地区附加费。用户问偏远地区配送总价，第二和第四段都需要。k=2 时只取到一段证据，召回率为 1/2。k=4 时两段都出现，召回率为 2/2。此时四段中有两段相关，精确率为 2/4。

[Retrieval-Augmented Generation · 2020-05-22](https://arxiv.org/abs/2005.11401v1)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我会把缺失的条款名写在评估表里。单看命中了一篇文档，很容易漏掉决定总价的第二条规定。

## 思考

如果现行运费和附加费后来合成了一段，比较前后两版召回率时该怎样重标答案？
