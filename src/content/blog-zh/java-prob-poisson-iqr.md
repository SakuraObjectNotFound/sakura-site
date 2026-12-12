---
title: "泊松分布实算：计算中间一半的跨度"
description: "固定窗口内的消息条数，平均每窗 4 条。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-09-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **2**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
2.00000000
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [泊松分布实算：反推九成覆盖门槛](/zh/blog/java-prob-poisson-p90/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

把中位数 4 标在 3 和 5 之间。左半段宽 1，右半段宽 1。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `PoissonDistribution(4)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
