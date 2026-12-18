---
title: "What a picture contributes to a table prediction"
description: "Cover the pictures in a table and try again. MulTaBench asks which images did real work and which just posed for the photo."
pubDate: 2026-05-15
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-11", "source": "https://arxiv.org/abs/2605.10616v1", "publisher": "arXiv"}
tags: ["AI Research", "AI News"]
featured: false
updatedDate: "2026-12-18"
draft: false
summaryZh: "把表格里的图片遮住，模型还能答对多少？用 MulTaBench 看看图片究竟出了力，还是来合影的。"
---

MulTaBench combines images and tables. If the answer survives hiding the photos, row numbers or prices may be giving it away.

## Worked example · Swap two photos in a product table

Build a table with an ID, a price and a photo in each row. Ask which row shows a striped cup. Cover the photos, restore them, then swap the images of the striped cup and a plain cup.

Compare the three row choices. If the answer moves with the image, repeat with freshly shuffled IDs to test whether numbering also influences the choice.

### Research reference

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

[This month in AI](/ai/month/2026-05/)

## Reflections

For a furniture table with price, category and photo, I would mask the photo and category in separate runs. Inspect the changed errors for information visible only in the photograph.

## A question to consider

How would you sample a test set if every training photo of a chair had the same wall behind it?
