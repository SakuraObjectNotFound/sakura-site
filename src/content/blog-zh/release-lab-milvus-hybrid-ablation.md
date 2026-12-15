---
title: "用三种问法检查 Milvus 的混合检索"
description: "同一个问题换三件外套，看看 Milvus 还能不能认出来。LangChain4j 1.19.0 更新了 Milvus 集成并支持混合搜索。只收集一种问法，很难看出文本匹配和向量召回分别贡献了什么。"
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

LangChain4j 1.19.0 更新了 Milvus 集成并支持混合搜索。只收集一种问法，很难看出文本匹配和向量召回分别贡献了什么。 [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

## 在项目里验证

给一份维修说明写三种查询：精确型号、完全不用型号的故障描述，以及把两者写在一起的请求。固定索引与候选数量，分开运行可用的单路检索和混合检索。对每组写下目标文档排名或缺席，并记录误排第一的文档。再换一份说明重复，避免结论依赖某个幸运型号。

## 读后有感

排名表里一个空格有两种意思：文档根本没进候选，或进了候选却被重新排序挤出去。把两步的记录分开，才能解释那次退步。

## 思考

哪一种提问最能代表你站点上那些搜不到说明书的读者？
