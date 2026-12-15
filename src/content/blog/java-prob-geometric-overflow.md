---
title: "Geometric distribution — Converting a tail into an expected count"
description: "Failures before the first success when each attempt succeeds with probability 0.25 (cutoff 5). Book a thousand trials. Expect roughly 177.97851563 overruns. Expectations are allowed to use decimals."
pubDate: 2026-05-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数，超限门槛为 5。把机会凑到一千次，预计约有 177.97851563 次超限。期望值允许带小数。"
---

Expected count per 1,000 trials ≈ **177.97851563**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = 1000 * (1.0 - d.cumulativeProbability(5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
177.97851563
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Estimating a tail after the first cutoff](/blog/java-prob-geometric-conditional/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each window has a 17.7978516% chance of exceeding 5. Scaling to 250 windows gives an expected count of 44.4946289. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `GeometricDistribution(0.25)`. What is the expected total for the day?
