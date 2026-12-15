---
title: "Triangular distribution — Converting a tail into an expected count"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven (cutoff 8). Book a thousand trials. Expect roughly 166.66666667 overruns. Expectations are allowed to use decimals."
pubDate: 2026-01-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期，超限门槛为 8。把机会凑到一千次，预计约有 166.66666667 次超限。期望值允许带小数。"
---

Expected count per 1,000 trials ≈ **166.66666667**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = 1000 * (1.0 - d.cumulativeProbability(8));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
166.66666667
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each window has a 16.6666667% chance of exceeding 8. Scaling to 250 windows gives an expected count of 41.6666667. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `TriangularDistribution(2, 5, 11)`. What is the expected total for the day?
