---
title: "Binomial distribution — Probability inside a service window"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-01-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **70.858381%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.70858381
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Converting a tail into an expected count](/blog/java-prob-binomial-overflow/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

At 6, the cumulative share reaches 96.1399157%. Of the original population, 25.2815348% lies at or below 2. Subtracting the two readings isolates the interval.Exactly 16.7790298% of the mass sits at 2.

## A question to consider

For `BinomialDistribution(12, 0.3)`, what probability would you report if the lower endpoint 2 counted too?
