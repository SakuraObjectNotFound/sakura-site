---
title: "ChiSquared distribution — Converting a tail into an expected count"
description: "The sum of squares of six independent standard normal residuals (cutoff 9). Scale the probability up to a thousand trials. Pencil in about 173.57807091 overruns."
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "六个独立标准正态残差的平方和，超限门槛为 9。把超限概率放大一千倍，就有了每千次约 173.57807091 次的心理准备。"
---

Expected count per 1,000 trials ≈ **173.57807091**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = 1000 * (1.0 - d.cumulativeProbability(9));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
173.57807091
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each window has a 17.3578071% chance of exceeding 9. Scaling to 250 windows gives an expected count of 43.3945177. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `ChiSquaredDistribution(6)`. What is the expected total for the day?
