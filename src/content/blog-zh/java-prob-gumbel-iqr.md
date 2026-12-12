---
title: "耿贝尔分布实算：计算中间一半的跨度"
description: "位置为 10、尺度为 2 的分块极大值模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **3.14506717**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
3.14506717
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [耿贝尔分布实算：超过门槛的概率](/zh/blog/java-prob-gumbel-exceed/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

把中位数 10.7330258 标在 9.3467315 和 12.4917986 之间。左半段宽 1.3862944，右半段宽 1.7587728。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `GumbelDistribution(10, 2)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
