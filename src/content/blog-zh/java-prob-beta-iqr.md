---
title: "贝塔分布实算：计算中间一半的跨度"
description: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
---

四分位距约为 **0.22831657**。

## 用 Java 计算
分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## 核对输出

```text
0.22831657
```

## 资料与延伸阅读
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [贝塔分布实算：区间内有多少概率](/zh/blog/java-prob-beta-band/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

把中位数 0.26445 标在 0.1611629 和 0.3894795 之间。左半段宽 0.1032871，右半段宽 0.1250295。只报一个跨度，读者很难看出中间这批数据往哪边挤。

## 思考

若把 `BetaDistribution(2, 5)` 产生的每个观测值都乘二再加一，两个四分位点和跨度分别会变成多少？
