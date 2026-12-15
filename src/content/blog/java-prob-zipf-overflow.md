---
title: "Zipf distribution — Converting a tail into an expected count"
description: "A lookup workload over thirty ranked keys with exponent 1.3 (cutoff 7). Scale the probability up to a thousand trials. Pencil in about 228.44208705 overruns."
pubDate: 2026-11-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "30 个键按热度排名，指数为 1.3 的查找负载，超限门槛为 7。把超限概率放大一千倍，就有了每千次约 228.44208705 次的心理准备。"
---

Expected count per 1,000 trials ≈ **228.44208705**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
228.44208705
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [Zipf distribution — Measuring the width of the middle half](/blog/java-prob-zipf-iqr/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each window has a 22.8442087% chance of exceeding 7. Scaling to 250 windows gives an expected count of 57.1105218. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `ZipfDistribution(30, 1.3)`. What is the expected total for the day?
