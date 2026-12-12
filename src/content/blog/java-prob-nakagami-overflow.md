---
title: "Nakagami distribution — Converting a tail into an expected count"
description: "A nonnegative signal amplitude with shape two and spread three. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Expected count per 1,000 trials ≈ **254.77265448**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = 1000 * (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
254.77265448
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each window has a 25.4772654% chance of exceeding 2. Scaling to 250 windows gives an expected count of 63.6931636. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `NakagamiDistribution(2, 3)`. What is the expected total for the day?
