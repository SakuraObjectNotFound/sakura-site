---
title: "Gamma distribution — Measuring the width of the middle half"
description: "Time spent in three independent exponential stages, each averaging two seconds. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-07-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **4.38620528**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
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
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Converting a tail into an expected count](/blog/java-prob-gamma-overflow/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Mark the median 5.3481206 between 3.4545988 and 7.8408041. The lower half of that interval spans 1.8935218 and the upper half spans 2.4926835. A single width hides where the median falls.

The numbers agree with the [chi-square example with six degrees of freedom](/blog/java-prob-chisquared-iqr/). A gamma distribution with shape 3 and scale 2 is precisely that chi-square distribution.

## A question to consider

For each observation from `GammaDistribution(3, 2)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
