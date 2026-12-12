---
title: "MulTaBench 追问表格里的图片究竟贡献了什么"
description: "MulTaBench 研究含文字、图片和结构化列的表格任务。读评测时值得检查：图片是真能帮助判断，还是只与标签碰巧同时出现。"
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://arxiv.org/abs/2605.10616v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
---

## 给商品表换一列照片

做一张只含编号、价格和照片的表格，问哪一行是条纹杯。先遮住照片，再恢复原图，最后只交换条纹杯和纯色杯的照片。

把三次选择的行号并排放好。若交换照片后答案跟着图片走，再换一套随机编号重试，可以进一步检查模型有没有依赖编号规律。

### 论文原文

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

想象一张家具表同时有价格、种类和照片。我会分别遮住照片与种类列，比较各组错在哪些样本，再看照片里是否真的有剩余字段无法表达的信息。

## 思考

如果训练集所有椅子都在同一面墙前拍照，应如何取测试集？
