---
title: "Three queries for a Milvus hybrid retrieval check"
description: "One question tries on three disguises for Milvus. LangChain4j 1.19.0 updated its Milvus integration and added hybrid search. A single style of question makes it hard to tell what each retriever contributes."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "同一个问题换三件外套，看看 Milvus 还能不能认出来。LangChain4j 1.19.0 更新了 Milvus 集成并支持混合搜索。只收集一种问法，很难看出文本匹配和向量召回分别贡献了什么。"
---

LangChain4j 1.19.0 updated its Milvus integration and added hybrid search. A single style of question makes it hard to tell what each retriever contributes. [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

## Try it in your project

Write three queries for one repair manual: its exact model code, a symptom described without the code, and a request combining both. Hold the index and candidate limit constant. Run the available individual retrievers and the hybrid search separately. Record the target’s rank or absence, along with the strongest false hit. Repeat for a second manual to reduce dependence on one fortunate code.

## Reflections

A blank in the rank table can mean the manual never entered the candidates or that reranking pushed it out. Saving the intermediate list makes the setback interpretable.

## A question to consider

Which query style best represents readers who cannot find their manual?
