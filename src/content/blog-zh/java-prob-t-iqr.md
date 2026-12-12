---
title: "学生 t 分布实算：计算中间一半的跨度"
description: "七个自由度下标准化均值误差的参考分布。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **1.42228356**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
1.42228356
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [学生 t 分布实算：换算一千个窗口的超限次数期望](/zh/blog/java-prob-t-overflow/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

把中位数 0 标在 -0.7111418 和 0.7111418 之间。左半段宽 0.7111418，右半段宽 0.7111418。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `TDistribution(7)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
