---
title: "UniformReal distribution — Measuring the width of the middle half"
description: "Retry jitter spread uniformly between two and eight seconds. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-07-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **3**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Reproduce the result

```text
3.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [UniformReal distribution — Sizing the share above a cutoff](/blog/java-prob-uniformreal-exceed/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Mark the median 5 between 3.5 and 6.5. The lower half of that interval spans 1.5 and the upper half spans 1.5. A single width hides where the median falls.

## A question to consider

For each observation from `UniformRealDistribution(2, 8)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
