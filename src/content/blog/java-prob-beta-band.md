---
title: "Beta distribution — Probability inside a service window"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five (window (0.2, 0.5]). The lower endpoint waits outside, the upper gets a seat. About 54.5985% of the probability lands inside."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5，区间为 (0.2, 0.5]。下界在门外，上界有座位，这段区间分到约 54.5985% 的概率。"
---

Probability inside the interval ≈ **54.5985%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = d.cumulativeProbability(0.5) - d.cumulativeProbability(0.2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.54598500
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Estimating a tail after the first cutoff](/blog/java-prob-beta-conditional/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

At 0.5, the cumulative share reaches 89.0625%. Of the original population, 34.464% lies at or below 0.2. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 0.2 under `BetaDistribution(2, 5)`? Would rounding the observations first change the count?
