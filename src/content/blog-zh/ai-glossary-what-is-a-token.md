---
title: "Token 是什么，为什么同一句话的计数会变"
description: "让两套假想词表分别处理 bookshelf，看看同一行文字为什么会产生不同的词元数。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "glossary"}
tags: ["AI Glossary", "AI"]
featured: false
draft: false
updatedDate: "2026-12-18"
---

词元是分词器交给模型的基本单位，可能是一个词的一部分，也可能带着前面的空格。预算要用目标模型对应的分词器计算。

做个纸上练习。假设词表甲把 bookshelf 拆为 book 和 shelf，词表乙刚好收录了 bookshelf。对同一字符串，甲记两个，乙记一个。这是教学用的两套假想词表。要估算真实请求，需用目标模型的分词器，连同提示、历史消息和工具声明一起计量。

[Sennrich et al. · 2015-08-31](https://arxiv.org/abs/1508.07909v1)

[AI 术语学习](/zh/ai/glossary/)

## 读后有感

我会在用量表保留分词器版本和原始字符串。这样切换模型之后，同一段文字算出不同数字时，仍能找回原因。

## 思考

在两段提示词里重复粘贴很长的工具说明，要从哪一份请求记录判断它实际占用多少？
