---
title: "Why two 12-megapixel photos can be ten times apart in size"
description: "Compare photos of a wall and a tree at the same resolution to see how repetition and compression affect file size."
pubDate: "2026-12-15"
tags: ["Explainers","Images","Compression"]
summaryZh: "同样的像素数，白墙和榕树的照片为什么大小不同？比较颜色、重复图案和压缩误差，再给截图选格式。"
featured: false
draft: false
updatedDate: "2026-12-18"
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

A number called a coefficient says how much of each pattern to use. Suppose we round one coefficient to the nearest step of ten. Both 19 and 21 are recorded as step 2. Multiply back during decoding and all we get is 20. A smaller value like 3 goes to zero.

That step is called quantisation. A long run of zeroes is easy to compress. Many encoders also store colour differences at a lower spatial resolution. A photograph often tolerates these compromises well.

In source code the tail of a semicolon might occupy only a few pixels. A pale ripple along a high-contrast edge is suddenly obvious. I check small type, thin red lines and punctuation on grey. Large headlines are much too generous to the encoder.

## Run a fair contest on your own images

In the [image toolbox](/tool/lab/#image), pick a photograph and a screenshot. Record their dimensions and byte counts. Start each round from the original so that the damage from a previous round stays out of the next one.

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

Every leaf on that tree has its own agenda. On the whiteboard I’d zoom straight in on the meeting date tucked away in the corner. For a screenshot I’d check the error message. If the last comma turns into a period, those saved bytes cost too much.

## A question to consider

One file has to carry both a photo and tiny text. Would you reduce the dimensions or lower the quality setting first? Which detail would you zoom in on to judge whether the text is still readable?
