---
title: "Binomial distribution — Converting a tail into an expected count"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3 (cutoff 6). Book a thousand trials. Expect roughly 38.60084306 overruns. Expectations are allowed to use decimals."
pubDate: 2026-01-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核，超限门槛为 6。把机会凑到一千次，预计约有 38.60084306 次超限。期望值允许带小数。"
---

Expected count per 1,000 trials ≈ **38.60084306**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = 1000 * (1.0 - d.cumulativeProbability(6));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
38.60084306
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each window has a 3.8600843% chance of exceeding 6. Scaling to 250 windows gives an expected count of 9.6502108. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `BinomialDistribution(12, 0.3)`. What is the expected total for the day?
