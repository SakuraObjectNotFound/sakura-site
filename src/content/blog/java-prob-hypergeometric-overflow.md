---
title: "Hypergeometric distribution — Converting a tail into an expected count"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked (cutoff 3). Book a thousand trials. Expect roughly 29.35455349 overruns. Expectations are allowed to use decimals."
pubDate: 2026-11-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记，超限门槛为 3。把机会凑到一千次，预计约有 29.35455349 次超限。期望值允许带小数。"
---

Expected count per 1,000 trials ≈ **29.35455349**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = 1000 * (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
29.35455349
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Estimating a tail after the first cutoff](/blog/java-prob-hypergeometric-conditional/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each window has a 2.9354553% chance of exceeding 3. Scaling to 250 windows gives an expected count of 7.3386384. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `HypergeometricDistribution(30, 8, 6)`. What is the expected total for the day?
