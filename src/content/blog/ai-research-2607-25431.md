---
title: "How CodeNib ties repository search results to a commit"
description: "A code match needs a street address. CodeNib tracks lexical, vector and structural hits back to a commit and a span of source."
pubDate: 2026-08-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-28", "source": "https://arxiv.org/abs/2607.25431v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "代码找到了，能精确到哪次提交、哪几行？CodeNib 用词法、向量和结构三条线索把结果送回现场。"
---

CodeNib studies repository context for coding agents. Treat the commit as part of an address so that older evidence remains testable after a move.

## Worked example · Move a function to a new file

Index a money-rounding function in a sample repository. Note the commit, path and line range of the hit. Move the definition into another file and leave a call at the original location.

Repeat the search and open the definition and the call separately. The old link should still explain the old revision. A search of the current revision should take you to the new definition.

### Research reference

[CodeNib: A Multi-View Data System for Serving Repository Context to Coding Agents · arXiv v1 · 2026-07-28](https://arxiv.org/abs/2607.25431v1)

[This month in AI](/ai/month/2026-07/)

## Reflections

I would move a function between files and search by its old name and new path. Recording the commit and returned lines makes stale indexing visible.

## A question to consider

What evidence identifies the right location when two indexes both find a same-named function?
