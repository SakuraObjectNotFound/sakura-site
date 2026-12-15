---
title: "Gamma distribution — Converting a tail into an expected count"
description: "Time spent in three independent exponential stages, each averaging two seconds (cutoff 8). How many overruns in a thousand trials? About 238.10330555 on average. Individual runs can improvise."
pubDate: 2026-06-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒，超限门槛为 8。一千次里能超限几回？平均约 238.10330555 次，单轮账单可不会照抄。"
---

Expected count per 1,000 trials ≈ **238.10330555**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = 1000 * (1.0 - d.cumulativeProbability(8));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
238.10330555
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Probability inside a service window](/blog/java-prob-gamma-band/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Each window has a 23.8103306% chance of exceeding 8. Scaling to 250 windows gives an expected count of 59.5258264. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `GammaDistribution(3, 2)`. What is the expected total for the day?
