---
title: "It reads 12 but boxes 21. Following coordinates through a multimodal model"
description: "Follow a fruit stall photo through cropping, resizing, padding and a thousand-unit grid. Recover the original price tag from its four coordinates."
pubDate: "2026-12-27"
ai: {"kind": "glossary"}
tags: ["AI", "Multimodal", "Coordinates"]
featured: false
draft: false
summaryZh: "从一张果摊照片出发，算清裁切、缩小、补边和千分坐标，用四个角找回价签原来的位置。"
---

Two cards sit side by side at a fruit stall. The one on the left says 12 yuan and the one on the right says 21. Asked the price of the box on the left, a program answers 12. Helpfully, it draws a red rectangle on the photograph. Inside the rectangle, as clear as day, are the digits 2 and 1.

Give it a moment before sending it back for reading lessons. Borrow the photo and sketch it on paper. With an invented image and a specified sequence of operations we can get every digit right and still draw that unsettling rectangle.

## A number for each edge

The original image is 1,200 pixels wide and 800 high. Put the origin at the top left. Count horizontal coordinates to the right and vertical coordinates down. Use grid boundaries, excluding the right and bottom boundaries from the box. Write the four numbers in the order left, top, right, bottom. The left sign occupies `[760, 300, 840, 380]` and the right one `[840, 300, 960, 380]`. They meet at 840 without sharing a column.

Some document models take both recognized text and the positions of the words on the page. Two identical occurrences of “total” at different heights in a table give little clue on their own to which amount belongs with which row. Combining different forms of information such as text, images and layout is one use of multimodal processing. We borrow a thousand-unit coordinate convention found in document models and invent a price tag program around it. Models have their own conventions. Our particular crop sizes belong to this exercise.

## Where has the photograph been?

The first operation trims the edges. Start the crop at 200, 100 on the original and end at 1,000, 700. The cropped image is 800 wide and 600 high. Move the zero on the rulers to the new top left. Subtract 200 from both horizontal coordinates and 100 from both vertical ones.

Next halve the width and height. Then add 50 pixels of blank space above and 50 below to make a square. Everything in the picture moves down 50 pixels on account of the white strip at the top. What about the bottom strip? It extends the canvas without pushing the words down a second time.

| Stage | Canvas size | Four edges of the 12 yuan sign |
| --- | --- | --- |
| Original | 1200 × 800 | 760, 300, 840, 380 |
| Cropped | 800 × 600 | 560, 200, 640, 280 |
| Half size | 400 × 300 | 280, 100, 320, 140 |
| Padded | 400 × 400 | 280, 150, 320, 190 |

Finally mark a thousand divisions on each ruler. Divide horizontal coordinates by the current width and multiply by a thousand. Divide vertical coordinates by the current height and multiply by a thousand. The four numbers are now 700, 375, 800 and 475. Our program sends them to the drawing component along with the recognized price of 12.

One more convention is easy to miss. Our table gives opposite corners. Some drawing programs expect the top left corner followed by width and height. After padding, the card is still only forty pixels wide and forty high. Pass 320 as its width and the right edge goes off the canvas. When a box is absurdly large, subtract left from right and top from bottom to see whether you can find those short edges again.

## A perfect fit on the wrong card

The drawing component has only the original photograph. Horizontally it multiplies 1,200 by 700 and 800 thousandths, giving 840 and 960. Vertically it multiplies 800 by the other two fractions, giving 300 and 380. Look at the first pair of boxes. The right sign fits perfectly. The excellent alignment at the top and bottom is particularly reassuring.

By a quirk of our example we trimmed 100 pixels from both top and bottom, halved the image and put back 50 at each end. A direct proportional conversion happens to work vertically. Test with a horizontal line alone and our program passes with flying colours.

Now walk back up the table. Convert from thousandths using the 400-pixel square. Subtract 50 from the top and bottom, double all four numbers, add 200 to the left and right and 100 to the top and bottom. The 12 yuan sign is home. When handing off coordinates, include the page number, canvas dimensions, crop origin, scale and actual padding on each side. If the document was rotated by ninety degrees, even the order of rotation and cropping matters.

For a practical test put a named box in each corner and one in the middle. Send them on the round trip and measure the error on every edge in pixels. Storing thousandths as integers introduces possible rounding loss. If half a box was lost in the crop, reversing the operations can recover only the surviving part. Arithmetic has nothing to say about the price written on the missing half.

## Sources

- [Xu and colleagues on text and layout in LayoutLM](https://arxiv.org/abs/1912.13318)
- [Hugging Face on coordinate order and normalization for LayoutLM](https://huggingface.co/docs/transformers/en/model_doc/layoutlm)

## Reflections

The neatest lines in the picture are the two vertical edges that went furthest astray. I think I'll be a little kinder to the next crooked box I see. At least it leaves the viewer with a suspicion.

## A question to consider

Put all 100 pixels of padding at the bottom and none at the top. What are the new coordinates in thousandths for the 12 yuan sign? Someone still reverses the operation assuming 50 above and 50 below. Which way does the red box move and by how many original pixels? Which corner marker would you inspect first?
