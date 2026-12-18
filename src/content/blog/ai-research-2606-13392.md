---
title: "How MiniMax Sparse Attention selects blocks to read"
description: "A long document lands on the desk. Which pages does each query group open first? Trace block selection in MiniMax sparse attention."
pubDate: 2026-06-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://arxiv.org/abs/2606.13392v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "长文档摆上桌，每组查询先翻哪几页？跟着 MiniMax 的稀疏注意力，看键值块怎样进入候选名单。"
---

Sparse attention selects positions for computation. This text test is inspired by MiniMax. A correct deadline alone cannot reveal which blocks the model selected.

## Worked example · Move an answer across a block boundary

Put “The return window is” and “seven days from delivery” in the same block of a test manual. Add padding at the start until the sentence straddles two blocks.

Keep the question and answer fixed. If you have block selection logs, check for both pieces. With only the final responses, record any difference and leave the cause open until you can inspect selection.

### Research reference

[MiniMax Sparse Attention · arXiv v1 · 2026-06-11](https://arxiv.org/abs/2606.13392v1)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would separate a rule from its exception by many pages, then ask about each and about the result when they conflict. The combined question can reveal a partially retrieved answer.

## A question to consider

Which question would you rerun first after moving the exception near a block boundary?
