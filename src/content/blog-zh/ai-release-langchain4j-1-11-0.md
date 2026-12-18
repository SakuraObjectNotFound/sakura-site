---
title: "用产品编号检验 Elasticsearch 混合检索"
description: "商品编号只差一位，邻居家的货就来了。给 LangChain4j 1.11.0 的 Elasticsearch 混合检索出一道认货题。"
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
ai: {"kind": "news", "eventDate": "2026-02-04", "source": "https://github.com/langchain4j/langchain4j/releases/tag/1.11.0", "publisher": "langchain4j"}
tags: ["AI News", "langchain4j"]
featured: false
draft: false
---

2 月 4 日的 LangChain4j 1.11.0 在 Elasticsearch 集成中加入了混合检索。型号与故障描述混在一个问句时，词项和语义两条检索路径各有可观察的贡献。

## 型号只差一位

准备三份维修笔记，其中一份精确包含型号，一份只描述相同症状，一份是外观相似的另一型号。对精确型号、症状改写和两者组合各跑一次，记录召回列表、合并名次和文档 ID。

只改型号中的一位数，保留故障描述。若两次第一名完全相同，回看词项检索有没有把型号切碎。

## 资料与延伸阅读
- [2026-02-04 · langchain4j 1.11.0](https://github.com/langchain4j/langchain4j/releases/tag/1.11.0)
- [第一次给 Transformers 5 做分词回归](/zh/blog/ai-release-transformers-v5-0-0/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会把“错误型号排第一”列为单独的失败，即使结果讨论的是同一种症状。用户要找的是手边的那台设备。

## 思考
如果只输入旧型号别名，哪条检索路径应该承担召回责任？
