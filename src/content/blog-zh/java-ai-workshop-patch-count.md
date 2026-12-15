---
title: "从图像边长算出视觉 patch 序列长度"
description: "图片进模型前先切方块，数错一排就少一串。视觉编码器把正方形图像切成 16×16 的块。先用整除尺寸验证位置编码表应有多少图像条目。"
pubDate: 2026-04-06
firstPublished: 2026-12-12
updatedDate: 2026-12-15
tags: ["Java", "AI Engineering"]
featured: false
draft: false
---

资料归档日为 2026-04-06，本文首次发布于 2026-12-12。

视觉编码器把正方形图像切成 16×16 的块。先用整除尺寸验证位置编码表应有多少图像条目。

## 把三个输入交给 Java 17
把代码保存为 `Demo.java`，运行 `java Demo.java`。每一行输出对应数组里同一位置的输入。
```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"16","224","384"}) {
            System.out.println((Integer.parseInt(s)/16)*(Integer.parseInt(s)/16));
        }
    }
}
```

## 核对输出

```text
1
196
576
```

## 给相片边缘多留一个像素

票据右下角有个小数点。预处理把图像缩到 225 × 225，接下来按 16 × 16 分块。若以左上角为原点，右下角最后一个像素能进入模型吗？再拿一张窄一点的票据对照。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
for (int width : new int[]{224, 225}) {
    int height = 225;
    int crop = (width / 16) * (height / 16);
    int pad = ((width + 15) / 16) * ((height + 15) / 16);
    System.out.println(crop + " " + pad + " " + (pad - crop));
}
```

**新增输出**

```text
196 210 14
196 225 29
```

宽 224 时只需在底部补出一行，共多 14 块。宽 225 时还要补一列，最右下的一格属于两条边，只算一次，差值是 14 加 14 再加 1。向下取整会把两张票据末行的小数点都裁掉。

调试时在四角画四色标记，直接查看预处理后的图像。这里数的是无重叠的网格，核算送进语言模型的长度还要单列额外标记和后续合并步骤。

## 资料与延伸阅读

- [Vision Transformer · Dosovitskiy et al.](https://arxiv.org/abs/2010.11929)
- [因果注意力实际允许多少位置对](/zh/blog/java-ai-workshop-attention-tri/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [逐项读懂倒数名次融合的得分](/zh/blog/java-ai-workshop-rffusion/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

分类词元、裁剪和补边会改变最终序列长度，要从图像块数单独记账。

## 思考

若图像边长比整倍数多一个像素，裁剪和补边会分别多出多少个图像块？
