---
title: "How CodeNib ties repository search results to a commit"
description: "CodeNib builds lexical, vector and structural views of a repository and maps results back to source ranges. After an edit, a reviewer can test whether a hit still identifies the intended implementation."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://arxiv.org/abs/2607.25431v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "CodeNib 为代码仓库建立词法、向量和结构视图，并把结果对应到源码范围。文件变化以后，可以检查旧索引的命中是否仍指向正确实现。"
---

## Move a function to a new file

Index a money-rounding function in a sample repository. Note the commit, path and line range of the hit. Move the definition into another file and leave a call at the original location.

Repeat the search and open the definition and the call separately. The old link should still explain the old revision. A search of the current revision should take you to the new definition.

### Research paper

[CodeNib: A Multi-View Data System for Serving Repository Context to Coding Agents · arXiv v1 · 2026-07-28](https://arxiv.org/abs/2607.25431v1)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would move a function between files and search by its old name and new path. Recording the commit and returned lines makes stale indexing visible.

## A question to consider

What evidence identifies the right location when two indexes both find a same-named function?
