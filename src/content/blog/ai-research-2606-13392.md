---
title: "How MiniMax Sparse Attention selects blocks to read"
description: "The paper groups keys and values into blocks and lets query groups select blocks separately. A long-input evaluation can therefore ask both what was selected and how the selected evidence was used."
pubDate: 2026-06-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-11", "source": "https://arxiv.org/abs/2606.13392v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "论文将键值表示按块组织，并让不同查询组各自挑选相关块。长输入的计算因此涉及两个问题：挑了哪些块，以及选中以后如何使用。"
---

## Move an answer across a block boundary

Put “The return window is” and “seven days from delivery” in the same block of a test manual. Add padding at the start until the sentence straddles two blocks.

Keep the question and answer fixed. If you have block selection logs, check for both pieces. With only the final responses, record any difference and leave the cause open until you can inspect selection.

### Research paper

[MiniMax Sparse Attention · arXiv v1 · 2026-06-11](https://arxiv.org/abs/2606.13392v1)

[This month in AI](/ai/month/2026-06/)

## Reflections

I would separate a rule from its exception by many pages, then ask about each and about the result when they conflict. The combined question can reveal a partially retrieved answer.

## A question to consider

Which question would you rerun first after moving the exception near a block boundary?
