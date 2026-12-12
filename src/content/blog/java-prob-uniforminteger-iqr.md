---
title: "UniformInteger distribution — Measuring the width of the middle half"
description: "A scheduler allocating uniformly across integer slots two through eight. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **4**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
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
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Checking the coverage of a median cutoff](/blog/java-prob-uniforminteger-median-check/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Mark the median 5 between 3 and 7. The lower half of that interval spans 2 and the upper half spans 2. A single width hides where the median falls.

## A question to consider

For each observation from `UniformIntegerDistribution(2, 8)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
