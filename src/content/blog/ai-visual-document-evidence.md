---
title: "Did the model read the chart or its caption?"
description: "Isolate shape recognition, reading order, localisation and table reasoning in five visual controls."
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI Research", "AI News", "Mistral AI"]
draft: false
summaryZh: "做五组视觉对照，分离图形判断、阅读顺序、区域定位与表格推理。"
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://mistral.ai/news/ocr-4/", "publisher": "Mistral AI"}
---

Place two arrows side by side in a table. The left one points up, the right one down. Caption both “trend”. In a fresh chat each time, ask which way the left arrow points. Send the original table twice. Expect “up” both times. Record any variation before you change a thing.

Start each new trial from the original table. Swap the two images and expect “down”. Change only the captions from “trend” to “movement” and the answer should still be “up”. Finally, mask both images. The model should say it cannot tell.

The arrows are the first exercise I devised for this article. Dates identify 2026 papers and announcements. You can draw the line puzzle, the two-column page and the product table yourself to check the results.

<span id="case-ai-research-2601-06521"></span>

## 01-10 · What a shape puzzle can reveal about a vision model

BabyVision examines visual reasoning. Recolour the puzzle while preserving its connections. The correct endpoint should stay put.

**Rotate the drawing and ask again**

Draw a line from a dot to A in the top right. Add three separate distractor lines ending at B, C and D. Ask which letter connects to the dot. Turn the sheet 90 degrees clockwise, labels and all. A moves to the bottom right and stays connected.

If the model picks the top right corner both times, trace the line it followed. Recording the two locations alongside the chosen endpoints makes a spatial shortcut easier to spot.

[BabyVision: Visual Reasoning Beyond Language · arXiv v1 · 2026-01-10](https://arxiv.org/abs/2601.06521v1)

<span id="case-ai-research-2603-13398"></span>

## 03-11 · Checking Qianfan-OCR on a two-column page

Optical character recognition (OCR) turns lettering in an image into text you can copy. Qianfan OCR works with whole pages. What happens if every word is right but the reader goes straight across both newspaper columns?

**Make an ordering error easy to spot**

Put “Your order has shipped” and “The parcel arrives tomorrow” in the left column. Put “Your invoice is ready” and “Check your email” in the right column. Label the sentences A, B, C and D in column order.

A transcript that runs A, C, B, D can get every word right while sending the reader back and forth between the parcel and the invoice. Compare the block positions in the layout output with the page, then check how the Markdown export joins the blocks.

### Record the two checks separately

Keep the page image, layout output and transcript together. Compare the words within each block. Then check each expected transition in the exported text, A→B, B→C and C→D. Narrow the gap between columns and repeat. Which breaks first, spelling or reading order? This four-sentence example illustrates a local test. The paper below reports the authors’ evaluation.

[Qianfan-OCR: A Unified End-to-End Model for Document Intelligence · arXiv v1 · 2026-03-11](https://arxiv.org/abs/2603.13398v1)

<span id="case-ai-research-2605-10616"></span>

## 05-11 · What a picture contributes to a table prediction

MulTaBench combines images and tables. If the answer survives hiding the photos, row numbers or prices may be giving it away.

**Swap two photos in a product table**

Build a table with an ID, a price and a photo in each row. Ask which row shows a striped cup. Cover the photos, restore them, then swap the images of the striped cup and a plain cup.

Compare the three row choices. If the answer moves with the image, repeat with freshly shuffled IDs to test whether numbering also influences the choice.

[MulTaBench: Benchmarking Multimodal Tabular Learning with Text and Image · arXiv v1 · 2026-05-11](https://arxiv.org/abs/2605.10616v1)

<span id="case-ai-research-2605-27365"></span>

## 05-26 · How LocateAnything treats a bounding box as a unit

Start the localisation question in LocateAnything with a ruler. A ten-pixel displacement becomes five pixels when the screenshot width is halved.

**One button at two scales**

Suppose a button spans horizontal coordinates 200 to 320 in an 800-pixel screenshot. Resize the whole image proportionally to 400 pixels. The expected edges are now 100 and 160.

Put both predicted boxes on the same scale before comparing centre displacement and width. A centre point can land on the button while an edge overlaps the neighbouring control. For instance, a prediction from 90 to 170 in the resized image still centres on 130, but spans 80 pixels instead of the expected 60.

[LocateAnything: Fast and High-Quality Vision-Language Grounding with Parallel Box Decoding · arXiv v1 · 2026-05-26](https://arxiv.org/abs/2605.27365v1)

<span id="case-ai-desk-ocr-block-location"></span>

## 06-23 · Mistral OCR 4 adds locations to extracted document text

Mistral AI released OCR 4 with bounding boxes, block types and confidence information alongside extracted text. A reviewer can associate a questionable value with a region of the original page. [Mistral AI · 2026-06-23](https://mistral.ai/news/ocr-4/)

**Eight items on page eight**

Make a practice scan with quantity 8 in the second column, price 18 in the third and page number 8 in the footer. Inspect the row, column and box attached to the extracted quantity. Recognising an 8 establishes the character. Its position distinguishes the quantity from the page number.

## Reflection

The quantity is 8. Full marks. Ask for a circle round that 8 on the scan and there it is, neatly drawn round the page number. I could put that table on page nine and get another item in stock.

## A question to consider

The predicted box spans 90 to 170 on a 400-pixel-wide image. On the 800-pixel original, the button next door starts at 330. Both boxes share the same top and bottom edges. How many pixels past that button’s left edge does the prediction reach?
