---
title: "Triangular distribution — Probability inside a service window"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **68.518519%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.68518519
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Measuring the width of the middle half](/blog/java-prob-triangular-iqr/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

At 8, the cumulative share reaches 83.3333333%. Of the original population, 14.8148148% lies at or below 4. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 4 under `TriangularDistribution(2, 5, 11)`? Would rounding the observations first change the count?
