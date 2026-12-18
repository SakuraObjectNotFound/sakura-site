---
title: "MulTaBench 追问表格里的图片究竟贡献了什么"
description: "把表格里的图片遮住，模型还能答对多少？用 MulTaBench 看看图片究竟出了力，还是来合影的。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://arxiv.org/abs/2605.10616v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
---

MulTaBench 把图像和表格放在同一道题里。若遮去照片仍能答对，行号或价格就可能泄露了答案。

## 案例 · 给商品表换一列照片

做一张只含编号、价格和照片的表格，问哪一行是条纹杯。先遮住照片，再恢复原图，最后只交换条纹杯和纯色杯的照片。

把三次选择的行号并排放好。若交换照片后答案跟着图片走，再换一套随机编号重试，可以进一步检查模型有没有依赖编号规律。

### 研究出处

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

想象一张家具表同时有价格、种类和照片。我会分别遮住照片与种类列，比较各组错在哪些样本，再看照片里是否真的有剩余字段无法表达的信息。

## 思考

如果训练集所有椅子都在同一面墙前拍照，应如何取测试集？
