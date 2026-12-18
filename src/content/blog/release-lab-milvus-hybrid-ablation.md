---
title: "Three queries for a Milvus hybrid retrieval check"
description: "Test Milvus with a part number, a symptom and a combined query, then compare the contribution of each retrieval path."
pubDate: 2026-08-15
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "分别用产品编号、症状和组合问题测试 Milvus，比较每一路检索对最终排名的贡献。"
---

LangChain4j 1.19.0 updated its Milvus integration and added hybrid search. A single style of question makes it hard to tell what each retriever contributes. [langchain4j/langchain4j 1.19.0 · 2026-08-14](https://github.com/langchain4j/langchain4j/releases/tag/1.19.0)

## Search by model number and symptom separately

Write three queries for one repair manual: its exact model code, a symptom described without the code, and a request combining both. Hold the index and candidate limit constant. Run the available individual retrievers and the hybrid search separately. Record the target’s rank or absence, along with the strongest false hit. Repeat for a second manual to reduce dependence on one fortunate code.

## Reflections

A blank in the rank table can mean the manual never entered the candidates or that reranking pushed it out. Saving the intermediate list makes the setback interpretable.

## A question to consider

Which query style best represents readers who cannot find their manual?
