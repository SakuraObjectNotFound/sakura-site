---
title: "Triangular distribution — Measuring the width of the middle half"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-03-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **2.72768917**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
2.72768917
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Converting a tail into an expected count](/blog/java-prob-triangular-overflow/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Mark the median 5.8038476 between 4.5980762 and 7.3257654. The lower half of that interval spans 1.2057714 and the upper half spans 1.5219178. A single width hides where the median falls.

## A question to consider

For each observation from `TriangularDistribution(2, 5, 11)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
