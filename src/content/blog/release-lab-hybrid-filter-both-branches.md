---
title: "One filter, two branches of hybrid retrieval"
description: "A hybrid search has two entrances. Check tickets at both. LangChain4j 1.17.0 fixed filter handling in the full-text branch of Elasticsearch hybrid search. Inspecting only the first fused result can hide a mismatch in one branch."
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "两条检索通道都得查票，只查一边会漏掉谁？LangChain4j 1.17.0 修复了 Elasticsearch 混合搜索全文分支的过滤条件。只检查融合后的第一条结果，可能漏掉另一条分支里的错配。"
---

LangChain4j 1.17.0 fixed filter handling in the full-text branch of Elasticsearch hybrid search. Inspecting only the first fused result can hide a mismatch in one branch. [langchain4j/langchain4j 1.17.0 · 2026-06-26](https://github.com/langchain4j/langchain4j/releases/tag/1.17.0)

## Try it in your project

Index two fictional manuals containing the same unusual model number, labelled A and B. Query the number with a filter for A. Inspect lexical matches, vector candidates and then the fused list. Set the retrieval limit high enough for both entries. If B appears, record the first list in which it occurs.

## Reflections

A plausible hit count and a convincing top result prove little here. Give the excluded document a strong reason to rank, then check whether the filter holds.

## A question to consider

Which intermediate list would best explain an unexpected hit in your setup?
