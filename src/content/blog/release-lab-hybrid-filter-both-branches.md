---
title: "One filter, two branches of hybrid retrieval"
description: "Two manuals share a part number but belong to different collections. Check filtering in both retrieval branches."
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
summaryZh: "两份手册包含相同的型号，却属于不同的集合。验证文本和向量两条路径有没有执行同一过滤条件。"
---

LangChain4j 1.17.0 fixed filter handling in the full-text branch of Elasticsearch hybrid search. Inspecting only the first fused result can hide a mismatch in one branch. [langchain4j/langchain4j 1.17.0 · 2026-06-26](https://github.com/langchain4j/langchain4j/releases/tag/1.17.0)

## Test an excluded document on both retrieval paths

Index two fictional manuals containing the same unusual model number, labelled A and B. Query the number with a filter for A. Inspect lexical matches, vector candidates and then the fused list. Set the retrieval limit high enough for both entries. If B appears, record the first list in which it occurs.

## Reflections

A plausible hit count and a convincing top result prove little here. Give the excluded document a strong reason to rank, then check whether the filter holds.

## A question to consider

Which intermediate list would best explain an unexpected hit in your setup?
