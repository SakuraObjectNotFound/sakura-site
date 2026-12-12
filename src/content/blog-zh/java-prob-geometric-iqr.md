---
title: "几何分布实算：计算中间一半的跨度"
description: "单次成功率 0.25 时，第一次成功前累计的失败次数。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **4**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
4.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [几何分布实算：检查中位门槛的实际覆盖率](/zh/blog/java-prob-geometric-median-check/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

把中位数 2 标在 0 和 4 之间。左半段宽 2，右半段宽 2。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `GeometricDistribution(0.25)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
