---
title: "Binomial distribution — Estimating a tail after the first cutoff"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **5.166172%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.05166172
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Probability inside a service window](/blog/java-prob-binomial-band/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

The first cut at 2 retains 74.7184652% of all observations. Just 3.8600843% of the original set clears 6. I would label the denominator of 5.1661718% as observations above 2.

## A question to consider

You have 500 observations above 2 under `BinomialDistribution(12, 0.3)`. How many would you expect to clear 6?
