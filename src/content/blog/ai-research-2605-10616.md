---
title: "What a picture contributes to a table prediction"
description: "MulTaBench studies tables that include text, images and structured columns. It raises a practical question about whether an image contributes evidence to a prediction."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://arxiv.org/abs/2605.10616v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: 2026-12-12
draft: false
summaryZh: "MulTaBench 研究含文字、图片和结构化列的表格任务。读评测时值得检查：图片是真能帮助判断，还是只与标签碰巧同时出现。"
---

## Swap two photos in a product table

Build a table with an ID, a price and a photo in each row. Ask which row shows a striped cup. Cover the photos, restore them, then swap the images of the striped cup and a plain cup.

Compare the three row choices. If the answer moves with the image, repeat with freshly shuffled IDs to test whether numbering also influences the choice.

### Research paper

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

[This month in AI](/ai/month/2026-05/)

## Reflections

For a furniture table with price, category and photo, I would mask the photo and category in separate runs. Inspect the changed errors for information visible only in the photograph.

## A question to consider

How would you sample a test set if every training photo of a chair had the same wall behind it?
