---
title: "Map a model’s point back through a padded image"
description: "Place a 640 × 320 image on a square canvas and test the edges where padding can be mistaken for a product location."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","Vision","Coordinates"]
featured: false
draft: false
summaryZh: "把 640 × 320 的原图放进方形画布，检查上下边缘，找出被误当成商品位置的空白。"
---

A warehouse photo shows two rows of boxes. A model returns a point, yet the circle on the original photo lands between the rows. A square photo works perfectly. The change in aspect ratio is a useful clue.

[The Molmo 3 integration notes](https://huggingface.co/blog/allenai/molmo3-vllm) describe pointing and segmentation outputs. Our application uses a deliberately simple convention. Coordinates are continuous pixel positions measured from the top left of the model canvas. Check the units at your adapter boundary.

## Start with a wide image

The original is 640 pixels wide and 320 high. To fit it on a square canvas of side 320, halve its width. Its height falls to 160. The photo fills the width, leaving 320 − 160 = 160 pixels to split evenly above and below. Row 80 starts the photo and row 240 is blank again. We write `[80, 240)` to include 80 and exclude 240.

Suppose the model points at `y = 120` on the canvas. That’s 120 − 80 = 40 pixels below the top of the photo. Undo the scaling and 40 ÷ 0.5 gives original row 80. If you skip the subtraction and double 120, the circle lands on row 240 of the original.

Save as `ImagePoint.java` and run `java ImagePoint.java` with JDK 17.

```java
public class ImagePoint {
    static String original(double x, double y, int w, int h, int side) {
        double scale = Math.min((double) side / w, (double) side / h);
        double left = (side - w * scale) / 2;
        double top = (side - h * scale) / 2;
        double u = (x - left) / scale;
        double v = (y - top) / scale;
        if (!(u >= 0 && u < w && v >= 0 && v < h)) return "padding";
        return (int) u + "," + (int) v;
    }
    public static void main(String[] args) {
        for (int y : new int[]{79, 80, 160, 239, 240})
            System.out.println(y + " -> " + original(160, y, 640, 320, 320));
    }
}
```

## Move to the edge

| Canvas y | Original position |
| ---: | --- |
| 79 | Top padding |
| 80 | Row 0 |
| 160 | Row 160 |
| 239 | Row 318 |
| 240 | Bottom padding |

The largest valid integer y on the canvas is 239. The corresponding row index in the original is (239 − 80) ÷ 0.5 = 318. Each whole unit on the canvas spans two original rows. Try `original(160, 239.5, 640, 320, 320)` and you get `320,319`. Casting the model coordinate to an integer early loses that half unit.

Portrait images put the padding on the sides. Store the actual resized dimensions and top-left offset with the image. Odd padding can leave an extra pixel on one side. Check the bounds before clipping to keep predictions in blank space from snapping to the outermost box.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `ImagePoint.java`

## Reflection

A circle in the middle makes for a lovely screenshot. I’d move it up and try `y=79` and `y=80`. A single pixel takes us from the padding to the first row of the photograph. That’s where I’d check the arithmetic.

## A question to consider

The site crops both sides of the photo to fill a card. Which dimensions and offsets would you measure before placing that circle on the card?
