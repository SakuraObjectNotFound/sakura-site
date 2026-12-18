---
title: "Checking Qianfan-OCR on a two-column page"
description: "Read across two columns and unrelated paragraphs start a conversation. Check reading order with Qianfan-OCR layout cues."
pubDate: 2026-03-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://arxiv.org/abs/2603.13398v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "两栏文字被读成一段，相邻两篇文章就开始隔行聊天。用千帆 OCR 的版面信息检查阅读顺序。"
---

Qianfan-OCR addresses document pages. One incorrect column transition can preserve every recognised character and still change the meaning.

## Worked example · Make an ordering error easy to spot

Put “Your order has shipped” and “The parcel arrives tomorrow” in the left column. Put “Your invoice is ready” and “Check your email” in the right column. Label the sentences A, B, C and D in column order.

A transcript that runs A, C, B, D can get every word right while sending the reader back and forth between the parcel and the invoice. Compare the block positions in the layout output with the page, then check how the Markdown export joins the blocks.

## Record the two checks separately

Keep the page image, layout output and transcript together. Compare the words within each block. Then check each expected transition in the exported text, A→B, B→C and C→D. Narrow the gap between columns and repeat. Which breaks first, spelling or reading order? This four-sentence example illustrates a local test. The paper below reports the authors’ evaluation.

[Qianfan-OCR: A Unified End-to-End Model for Document Intelligence · arXiv v1 · 2026-03-11](https://arxiv.org/abs/2603.13398v1)

[This month in AI](/ai/month/2026-03/)

## Reflections

I would put a distinctive word at the foot of each column and inspect where the Markdown changes column. A search can find both words even when the paragraphs join in the wrong order.

## A question to consider

Who should set the expected reading order for a footnote spanning both columns?
