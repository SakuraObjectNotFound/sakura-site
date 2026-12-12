---
title: "Levy distribution — Converting a tail into an expected count"
description: "A one-sided heavy-tail waiting model with location zero and scale one. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "起点 0、尺度 1 的单侧重尾等待模型。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Expected count per 1,000 trials ≈ **382.92492255**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = 1000 * (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
382.92492255
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [Levy distribution — Sizing the share above a cutoff](/blog/java-prob-levy-exceed/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each window has a 38.2924923% chance of exceeding 4. Scaling to 250 windows gives an expected count of 95.7312306. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `LevyDistribution(0, 1)`. What is the expected total for the day?
