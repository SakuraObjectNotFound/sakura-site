---
title: "T distribution — Measuring the width of the middle half"
description: "A reference distribution for a standardised mean error with seven degrees of freedom. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "七个自由度下标准化均值误差的参考分布。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **1.42228356**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Reproduce the result

```text
1.42228356
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [T distribution — Converting a tail into an expected count](/blog/java-prob-t-overflow/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Mark the median 0 between -0.7111418 and 0.7111418. The lower half of that interval spans 0.7111418 and the upper half spans 0.7111418. A single width hides where the median falls.

## A question to consider

For each observation from `TDistribution(7)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
