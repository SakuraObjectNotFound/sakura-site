---
title: "Counting non-overlapping square image patches"
description: "A vision encoder cuts a square image into 16-by-16 patches. Use divisible dimensions to check how many image entries its position table needs."
pubDate: 2026-04-06
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "AI Engineering"]
featured: false
draft: false
summaryZh: "视觉编码器把正方形图像切成 16×16 的块。先用整除尺寸验证位置编码表应有多少图像条目。"
---

A 224-pixel square fits fourteen non-overlapping 16-pixel squares along each edge. Count the 196 patches before adding any classification token.

## Java 17 · `java Demo.java`

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","224","384"}) {
            System.out.println((Integer.parseInt(s)/16)*(Integer.parseInt(s)/16));
        }
    }
}
```

**Output**

```text
1
196
576
```

## One more pixel around a photo

A decimal point sits in the bottom right corner of a receipt resized to 225 by 225. Patches measure 16 by 16 and begin at the top left. Does the last pixel survive? Try a narrower receipt as a control.

[Code and expected output](/downloads/sakura-java-labs-20261215.zip) · Add the following lines at the end of `main`.

```java
for (int width : new int[]{224, 225}) {
    int height = 225;
    int crop = (width / 16) * (height / 16);
    int pad = ((width + 15) / 16) * ((height + 15) / 16);
    System.out.println(crop + " " + pad + " " + (pad - crop));
}
```

**Additional output**

```text
196 210 14
196 225 29
```

At width 224, padding adds a row of 14 patches. At width 225 it also adds a column. The bottom right patch belongs to both borders and counts once, giving 14 plus 14 plus one. Cropping from the bottom would lose the decimal point in both receipts.

Mark the four corners in distinct colors and inspect the processed image. These counts cover a grid of disjoint patches. Account separately for extra tokens and any later merging before budgeting language model input.

## Sources and further reading

- [Vision Transformer · Dosovitskiy et al.](https://arxiv.org/abs/2010.11929)
- [Counting visible pairs in causal attention](/blog/java-ai-workshop-attention-tri/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [Tracing a contribution to reciprocal-rank fusion](/blog/java-ai-workshop-rffusion/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Class tokens, cropping and padding can alter sequence length. Account for them separately from image patches.

## A question to consider

Increase an exactly divisible image side by one pixel. How do cropping and padding change the patch count?
