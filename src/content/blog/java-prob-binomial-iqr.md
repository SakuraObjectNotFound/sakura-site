---
title: "Binomial distribution — Measuring the width of the middle half"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-05-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **3**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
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
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Estimating a tail after the first cutoff](/blog/java-prob-binomial-conditional/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Mark the median 4 between 2 and 5. The lower half of that interval spans 2 and the upper half spans 1. A single width hides where the median falls.

## A question to consider

For each observation from `BinomialDistribution(12, 0.3)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
