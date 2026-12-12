---
title: "F distribution — Converting a tail into an expected count"
description: "A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-11-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "两个独立方差估计之比，分子与分母自由度为 5 和 12。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Expected count per 1,000 trials ≈ **150.92607909**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = 1000 * (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
150.92607909
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F distribution — Estimating a tail after the first cutoff](/blog/java-prob-f-conditional/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each window has a 15.0926079% chance of exceeding 2. Scaling to 250 windows gives an expected count of 37.7315198. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `FDistribution(5, 12)`. What is the expected total for the day?
