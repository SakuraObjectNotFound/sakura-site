---
title: "Binomial distribution — Checking the coverage of a median cutoff"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage."
pubDate: 2026-06-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
---

Cumulative probability at the median ≈ **72.365547%**.

## Calculate it in Java
Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.72365547
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Measuring the width of the middle half](/blog/java-prob-binomial-iqr/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 3 covers 49.2515773%, while 4 covers 72.365547%. This step crosses the 50% target. Report the attained coverage alongside the target.

## A question to consider

Under `BinomialDistribution(12, 0.3)`, how many extra exceedances per thousand would you expect if the cutoff fell from 4 to 3?
