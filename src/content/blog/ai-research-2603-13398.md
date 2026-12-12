---
title: "Checking Qianfan-OCR on a two-column page"
description: "Qianfan-OCR combines layout analysis and transcription and can produce layout information before the final text. On two-column pages, reading order and character recognition deserve separate checks."
pubDate: 2026-03-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-11", "source": "https://arxiv.org/abs/2603.13398v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "Qianfan-OCR 把版面分析与文档转写放进同一模型，可在给出正文前生成版面信息。对两栏资料，段落先后和单个字的识别准确度应分别核验。"
---

## Make an ordering error easy to spot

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
