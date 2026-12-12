---
title: "Poisson distribution — Measuring the width of the middle half"
description: "Messages per fixed window with a mean of four. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-09-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "固定窗口内的消息条数，平均每窗 4 条。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **2**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Reproduce the result

```text
2.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [Poisson distribution — Finding a cutoff for 90% coverage](/blog/java-prob-poisson-p90/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Mark the median 4 between 3 and 5. The lower half of that interval spans 1 and the upper half spans 1. A single width hides where the median falls.

## A question to consider

For each observation from `PoissonDistribution(4)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
