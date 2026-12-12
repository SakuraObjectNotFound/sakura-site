---
title: "读一份智能体执行报告，区分画出来的分支和走过的分支"
description: "LangChain4j 1.12.1 加入智能体拓扑与执行过程的 HTML 报告。一张流程图可以画出三条路，一次调用只走其中一条。"
pubDate: 2026-03-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

LangChain4j 1.12.1 加入智能体拓扑与执行过程的 HTML 报告。一张流程图可以画出三条路，一次调用只走其中一条。 [langchain4j/langchain4j 1.12.1 · 2026-03-05](https://github.com/langchain4j/langchain4j/releases/tag/1.12.1)

## 在项目里验证

给测试工作流留两个明确出口：订单已完成就生成收据，缺少地址就请求补填。用固定输入各跑一次，分别保存报告，记录本次经过的节点、节点的先后次序和最后交给调用方的结果。两份报告都应该能找到同一个分流点，但完成订单那次应只记录生成收据的实际调用。

## 读后有感

把无关输入换成匿名样本，照样能看出分支走向。排查时我最想保留的是能把一次请求与一份报告对上的运行编号。

## 思考

如果流程图多了一条备用分支，哪些断言仍应成立？
