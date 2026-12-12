---
title: "Beta distribution — Converting a tail into an expected count"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-07-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Expected count per 1,000 trials ≈ **109.375**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = 1000 * (1.0 - d.cumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
109.37500000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Finding a cutoff for 90% coverage](/blog/java-prob-beta-p90/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Each window has a 10.9375% chance of exceeding 0.5. Scaling to 250 windows gives an expected count of 27.34375. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `BetaDistribution(2, 5)`. What is the expected total for the day?
