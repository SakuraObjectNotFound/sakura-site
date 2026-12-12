---
title: "手算一次知识库检索的命中位置"
description: "三次搜索都找到了资料，但第一条有用结果出现的位置各不相同。用倒数排名检查这三次搜索。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "lab"}
tags: ["AI Practice Lab", "AI"]
featured: false
draft: false
---

## 练习与核对

练习输入：查询甲的首个相关结果排第 1，乙排第 2，丙在检查的前五条里没有命中。先分别写下 1 除以名次的值，丙记 0。结果应为 1、0.5、0，平均为 0.5。现在把乙的命中移动到第 4，新的平均值为 (1+0.25+0)/3，约 0.417。这个读数只关注第一条有用结果。

[TREC-8 Question Answering Track · 1999](https://trec.nist.gov/pubs/trec8/papers/qa_report.pdf)

[AI 实训室](/zh/ai/lab/)

## 读后有感

一张看上去差不多的结果页，多翻两条就改变了分数。我会把这项指标留给读者只需一条证据的任务。

## 思考

如果必须找到两份不同条例才能答题，还应记录哪个数字？
