---
title: "给有类型的 A2A 参数留一份传输样本"
description: "LangChain4j 1.13.1 修正了有类型的 A2A 智能体如何取得实参类型。日志中的 17 既可能是数字，也可能是两个字符。"
pubDate: 2026-04-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

资料归档于 2026-04-24，本站首次发布于 2026-12-12。

LangChain4j 1.13.1 修正了有类型的 A2A 智能体如何取得实参类型。日志中的 17 既可能是数字，也可能是两个字符。 [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

## 在项目里验证

让本地测试接收器记录反序列化前的 JSON。定义两个不同参数：quantity 是整数，reference 是字符串。传 quantity 为 17、reference 为“017”，再把 quantity 改成 0 跑一次。断言接收端看到的 JSON 节点类型、前导零和数值都正确；打印日志时不要把两个值提前格式化成字符串。

## 读后有感

前导零是这个例子里最便宜的检查点。调试器里都显示成 17 的两种写法，到库存系统可能已经代表不同货号了。

## 思考

哪些业务标识符全由数字写成，却必须按文本保留？
