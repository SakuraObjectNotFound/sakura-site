---
title: "Laplace distribution — Converting a tail into an expected count"
description: "A positional residual centred at zero with scale two pixels (cutoff 3). Budget for a thousand trials and the expected overrun count lands near 111.56508007."
pubDate: 2026-10-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "以零为中心、尺度为 2 像素的位置残差，超限门槛为 3。给一千次试验备本账，超限次数的期望约为 111.56508007。"
---

Expected count per 1,000 trials ≈ **111.56508007**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = 1000 * (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
111.56508007
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [Laplace distribution — Sizing the share above a cutoff](/blog/java-prob-laplace-exceed/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each window has a 11.156508% chance of exceeding 3. Scaling to 250 windows gives an expected count of 27.89127. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `LaplaceDistribution(0, 2)`. What is the expected total for the day?
