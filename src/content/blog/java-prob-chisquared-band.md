---
title: "ChiSquared distribution — Probability inside a service window"
description: "The sum of squares of six independent standard normal residuals (window (3, 9]). Fence off a window open on the left and closed on the right. It catches about 63.526876%."
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "六个独立标准正态残差的平方和，区间为 (3, 9]。一段左开右闭的围栏，圈住的概率约为 63.526876%。"
---

Probability inside the interval ≈ **63.526876%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.cumulativeProbability(9) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.63526876
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [ChiSquared distribution — Sizing the share above a cutoff](/blog/java-prob-chisquared-exceed/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

At 9, the cumulative share reaches 82.6421929%. Of the original population, 19.1153169% lies at or below 3. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 3 under `ChiSquaredDistribution(6)`? Would rounding the observations first change the count?
