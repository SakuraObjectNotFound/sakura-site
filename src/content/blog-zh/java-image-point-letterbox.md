---
title: "模型指向了图中哪个点？用 Java 还原补边前的坐标"
description: "把 640 × 320 的原图放进方形画布，检查上下边缘，找出被误当成商品位置的空白。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","Vision","Coordinates"]
featured: false
draft: false
---

仓库照片上有两排箱子。模型返回一个点，网页在原图上画了圈，偏偏圈在两排之间。换一张正方形照片又准了。这个现象给出的第一条线索是长宽比。

[Molmo 3 的集成记录](https://huggingface.co/blog/allenai/molmo3-vllm)介绍了指点和分割输出。我们给上层应用约定一份简单的输入格式，坐标以模型画布的左上角为原点，单位是连续的像素坐标。实际对接前要先向模型适配层确认单位。

## 从一张横图开始

原图宽 640、高 320，方形画布边长 320。要把整张照片放进去，宽度得缩小一半，高度跟着缩到 160。左右贴边，上下剩下的 320 − 160 = 160 个像素平分，各补 80。于是第 80 行才见到照片，第 240 行又回到空白。程序把这一段写成 `[80, 240)`，含 80，不含 240。

假设模型指着画布上 `y = 120` 的位置。它在照片上沿往下 120 − 80 = 40 个像素处。还原到原图，40 ÷ 0.5 = 80。要是忘了扣掉上边那道空白，直接把 120 翻倍，圈就落到了原图第 240 行。

保存为 `ImagePoint.java`，用 JDK 17 运行 `java ImagePoint.java`。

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

## 把光标移到边缘

| 画布上的 y | 对应原图的位置 |
| ---: | --- |
| 79 | 上方空白 |
| 80 | 第 0 行 |
| 160 | 第 160 行 |
| 239 | 第 318 行 |
| 240 | 下方空白 |

有效的整数纵坐标最大是 239，反算到原图的行下标为 (239 − 80) ÷ 0.5 = 318。因为画布上移动一个整单位，原图上就跨过两行。试一下 `original(160, 239.5, 640, 320, 320)`，会得到 `320,319`。如果预先把模型坐标转成整数，这半个单位就消失了。

把图换成竖图时，补边会跑到左右。生产程序最好随图片保存实际缩放后的宽高和左上偏移。遇到奇数补边，一边可能比另一边多一个像素。先判定是否在图内，才能避免把空白里的点吸附到最边缘的箱子上。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `ImagePoint.java`

## 读后有感

把圈画在正中间，截图多半挺漂亮。我会再往上挪一挪，专看 `y=79` 和 `y=80`。只隔一个像素，前一个点还在补边里，后一个已经落到照片的第一行了。

## 思考

网页为了填满卡片，又从照片两侧各裁了一块。要把原图上的圈搬过来，还得量出哪些尺寸和偏移？
