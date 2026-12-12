---
title: "F 分布实算：计算中间一半的跨度"
description: "两个独立方差估计之比，分子与分母自由度为 5 和 12。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **1.00917356**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
1.00917356
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F 分布实算：区间内有多少概率](/zh/blog/java-prob-f-band/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
交换两组方差还会交换自由度并取倒数，组别顺序应该写进列名。

## 思考
两个批次的四分位跨度相同，还应检查哪个位置量才能发现整体平移？
