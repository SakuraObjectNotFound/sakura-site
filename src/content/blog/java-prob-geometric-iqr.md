---
title: "Geometric distribution — Measuring the width of the middle half"
description: "Failures before the first success when each attempt succeeds with probability 0.25. Line up percentiles 25 and 75. They stand about 4 apart."
pubDate: 2026-08-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。第 25 和第 75 百分位站好，两人相距约 4。"
---

Interquartile range ≈ **4**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Reproduce the result

```text
4.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Checking the coverage of a median cutoff](/blog/java-prob-geometric-median-check/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Mark the median 2 between 0 and 4. The lower half of that interval spans 2 and the upper half spans 2. A single width hides where the median falls.

## A question to consider

For each observation from `GeometricDistribution(0.25)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
