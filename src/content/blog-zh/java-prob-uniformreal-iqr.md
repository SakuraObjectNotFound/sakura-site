---
title: "连续均匀分布实算：计算中间一半的跨度"
description: "在 2 到 8 秒之间均匀撒开的重试抖动。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **3**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
3.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [连续均匀分布实算：超过门槛的概率](/zh/blog/java-prob-uniformreal-exceed/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

把中位数 5 标在 3.5 和 6.5 之间。左半段宽 1.5，右半段宽 1.5。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `UniformRealDistribution(2, 8)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
