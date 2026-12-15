---
title: "ChiSquared distribution — Measuring the width of the middle half"
description: "The sum of squares of six independent standard normal residuals. Give the extremes a break. The middle half spans about 4.38620528."
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "六个独立标准正态残差的平方和。两端最抢镜的先歇一会儿，中间那半截跨度约 4.38620528。"
---

Interquartile range ≈ **4.38620528**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
4.38620528
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [ChiSquared distribution — Estimating a tail after the first cutoff](/blog/java-prob-chisquared-conditional/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Mark the median 5.3481206 between 3.4545988 and 7.8408041. The lower half of that interval spans 1.8935218 and the upper half spans 2.4926835. A single width hides where the median falls.

## A question to consider

For each observation from `ChiSquaredDistribution(6)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
