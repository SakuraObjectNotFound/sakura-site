---
title: "F distribution — Measuring the width of the middle half"
description: "A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "两个独立方差估计之比，分子与分母自由度为 5 和 12。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **1.00917356**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
1.00917356
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F distribution — Probability inside a service window](/blog/java-prob-f-band/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Mark the median 0.9212415 between 0.5297478 and 1.5389214. The lower half of that interval spans 0.3914937 and the upper half spans 0.6176799. A single width hides where the median falls.

## A question to consider

For each observation from `FDistribution(5, 12)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
