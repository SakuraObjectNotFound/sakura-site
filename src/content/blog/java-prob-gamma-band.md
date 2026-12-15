---
title: "Gamma distribution — Probability inside a service window"
description: "Time spent in three independent exponential stages, each averaging two seconds (window (4, 8]). The lower endpoint waits outside, the upper gets a seat. About 43.857311% of the probability lands inside."
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒，区间为 (4, 8]。下界在门外，上界有座位，这段区间分到约 43.857311% 的概率。"
---

Probability inside the interval ≈ **43.857311%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.43857311
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

At 8, the cumulative share reaches 76.1896694%. Of the original population, 32.3323584% lies at or below 4. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 4 under `GammaDistribution(3, 2)`? Would rounding the observations first change the count?
