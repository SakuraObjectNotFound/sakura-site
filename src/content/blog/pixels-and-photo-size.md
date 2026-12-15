---
title: "Why two 12-megapixel photos can be ten times apart in size"
description: "Point the same phone at a wall and a leafy tree. Follow the pixels through PNG and JPEG, then use a tiny experiment to pick a format for screenshots and photos."
pubDate: "2026-12-15"
tags: ["Explainers","Images","Compression"]
summaryZh: "拍一面白墙，再拍一棵榕树。手机数出来的像素一样多，存储空间却有自己的想法。把照片拆成颜色、重复和误差，顺便给聊天截图选个格式。"
featured: false
draft: false
---

Find two photographs with identical dimensions. One shows a whiteboard with the next meeting date in a corner. The other catches a tree in full leaf. Both measure 4000 by 3000 pixels. Why might the tree take several times as much storage?

When choosing test images for the compression tool on this site, I like to add a screenshot of source code. A wall, a tree and a row of parentheses each reveal a weakness in a clever way of saving space.

## The pixel count gives us a seating plan

Imagine unpacking both pictures on a workbench. Give each pixel three channels, red, green and blue, with one byte per channel. Leave transparency and everything else out for now. Each picture occupies 36 million bytes, about 34.3 MiB. At this stage they really are the same size.

An editor that reserves a fourth byte per pixel for transparency would need 48 million bytes. It may also keep the original, a preview and an undo history. A modest file in your gallery can occupy tens of megabytes when opened. The gallery tells you how much room it takes to store the packed version.

Now dictate two rows of grey levels to a friend. The first reads 120, 120, 120, 120, 120, 120. The second goes 120, 13, 247, 80, 159, 4. You can say “six copies of 120” for the first. The second costs a little more breath. They have exactly the same number of seats.

## PNG can ask a neighbour

A wall lit from the side might yield 120, 121, 122, 123, 124, 125. There are no repeats. Try recording 120 followed by five increments of one. The regularity is back.

One PNG row filter predicts a byte from the corresponding byte of the pixel to its left and records the difference. Other filters can use the row above or a prediction from several neighbours. The decoder knows the rule and can undo it. Compression then looks for repeated sequences and gives frequent symbols economical codes. The six numbers only illustrate prediction. A real file pays for filter choices and structure, so a tiny image can even grow.

A photographed wall can be surprisingly uncooperative. In dim light, sensor noise fills an apparently flat area with small changes. Your eyes are happy to call the whole thing white. A lossless encoder owes you every variation. Compare a digitally painted patch with a photo of a similar surface in poor light to see the cost.

## Why JPEG annoys programmers

A common lossy JPEG encoder works on small blocks. It represents a block as a mixture of patterns ranging from gradual changes to tight oscillations. Think of layering stripes of different widths to recreate a curtain. A flat region needs few ingredients. A canopy of leaves needs many.

During quantisation the encoder groups coefficients into steps. Nearby values can land in the same bin. Many small coefficients become zero. The decoder has no way to recover the exact original number from its bin. Many encoders also store colour differences at a lower spatial resolution. A photograph often tolerates these compromises well.

In source code the tail of a semicolon might occupy only a few pixels. A pale ripple along a high-contrast edge is suddenly obvious. I check small type, thin red lines and punctuation on grey. Large headlines are much too generous to the encoder.

## Run a fair contest on your own images

In the [image toolbox](/tool/lab/), pick a photograph and a screenshot. Record their dimensions and byte counts. Start each round from the original so that the damage from a previous round stays out of the next one.

| Experiment | Hold constant | Inspect |
|---|---|---|
| Export PNG and JPEG | Width and height | Parentheses, leaf texture, transparent areas |
| Halve width and height | Source image and format | Pixel count falls to a quarter. Does file size follow? |
| Adjust lossy quality | Source and output dimensions | First setting that interferes with the intended use |

Look at the delivery size first. Zoom in later to investigate. A table that looks fine in a chat window may already have lost a decimal point that a text recogniser needs. A quality setting of 80 has no universal physical unit. Record the software and format too.

Camera metadata, thumbnails and colour profiles also take space. Even files that decode to identical pixels may carry different luggage. The factor of ten in the title is one possibility. There is no official exchange rate between trees and walls.

## Sources and further reading

[MDN image format guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types) · [W3C PNG specification](https://www.w3.org/TR/png-3/)

[Auditing a recognised table](/blog/ocr-table-audit/) · [How shrinking a QR code can hurt it](/blog/qr-error-correction/)

## Reflections

When publishing a technical screenshot I care most about the very end of the error line. If a reader has to guess whether the last mark is a comma or a full stop, even a 90% saving has handed work to the reader.

## A question to consider

If one table must serve as both an article thumbnail and a downloadable original for text recognition, what dimensions would you keep for each, and which cell would you use to judge them?
