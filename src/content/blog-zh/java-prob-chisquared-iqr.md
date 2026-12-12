---
title: "卡方分布实算：计算中间一半的跨度"
description: "六个独立标准正态残差的平方和。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **4.38620528**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
4.38620528
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [卡方分布实算：通过第一道门槛后还会走多远](/zh/blog/java-prob-chisquared-conditional/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
相关残差会破坏这组六个自由度的解释，检查采样来源和标准化方式。

## 思考
两个批次的四分位跨度相同，还应检查哪个位置量才能发现整体平移？
