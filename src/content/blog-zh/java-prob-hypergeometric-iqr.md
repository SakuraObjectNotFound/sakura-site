---
title: "超几何分布实算：计算中间一半的跨度"
description: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-01-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **1**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
1.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

把中位数 2 标在 1 和 2 之间。左半段宽 1，右半段宽 0。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `HypergeometricDistribution(30, 8, 6)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
