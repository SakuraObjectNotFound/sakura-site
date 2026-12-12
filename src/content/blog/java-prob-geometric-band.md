---
title: "Geometric distribution — Probability inside a service window"
description: "Failures before the first success when each attempt succeeds with probability 0.25. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **38.452148%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.38452148
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Sizing the share above a cutoff](/blog/java-prob-geometric-exceed/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

At 5, the cumulative share reaches 82.2021484%. Of the original population, 43.75% lies at or below 1. Subtracting the two readings isolates the interval.Exactly 18.75% of the mass sits at 1.

## A question to consider

For `GeometricDistribution(0.25)`, what probability would you report if the lower endpoint 1 counted too?
