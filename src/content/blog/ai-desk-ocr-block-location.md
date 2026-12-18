---
title: "Mistral OCR 4 adds locations to extracted document text"
description: "Use image coordinates to catch a recognised number that slipped from the quantity column into the price column."
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://mistral.ai/news/ocr-4/", "publisher": "Mistral AI"}
tags: ["AI News", "Mistral AI"]
featured: false
draft: false
summaryZh: "扫描表格里的数字识别对了，落在了错误的列。用原图坐标找出数量和单价在哪里换了位置。"
updatedDate: "2026-12-18"
---

Mistral AI released OCR 4 with bounding boxes, block types and confidence information alongside extracted text. A reviewer can associate a questionable value with a region of the original page. [Mistral AI · 2026-06-23](https://mistral.ai/news/ocr-4/)

## Exercise · Swapped table columns

Make a practice scan with quantity 8 in the second column, price 18 in the third and page number 8 in the footer. Inspect the row, column and box attached to the extracted quantity. Recognising an 8 establishes the character. Its position distinguishes the quantity from the page number.

[More AI news from this month](/ai/news/#m-2026-06)

## Reflections

A confidence score can choose the first cell for review. Its bounding box gives the reviewer a way to check that cell against the page before accepting it.

## A question to consider

Which fields in your documents are most likely to get paired incorrectly when reading order changes?
