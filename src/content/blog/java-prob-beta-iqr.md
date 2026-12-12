---
title: "Beta distribution — Measuring the width of the middle half"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **0.22831657**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Reproduce the result

```text
0.22831657
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Probability inside a service window](/blog/java-prob-beta-band/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Mark the median 0.26445 between 0.1611629 and 0.3894795. The lower half of that interval spans 0.1032871 and the upper half spans 0.1250295. A single width hides where the median falls.

## A question to consider

For each observation from `BetaDistribution(2, 5)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
