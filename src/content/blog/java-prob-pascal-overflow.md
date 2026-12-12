---
title: "Pascal distribution — Converting a tail into an expected count"
description: "Failures before three successes with per-attempt success probability 0.4. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-02-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Expected count per 1,000 trials ≈ **167.2897536**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
167.28975360
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Checking the coverage of a median cutoff](/blog/java-prob-pascal-median-check/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each window has a 16.7289754% chance of exceeding 7. Scaling to 250 windows gives an expected count of 41.8224384. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `PascalDistribution(3, 0.4)`. What is the expected total for the day?
