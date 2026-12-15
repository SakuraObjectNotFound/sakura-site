---
title: "F distribution — Probability inside a service window"
description: "A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom (window (0.7, 2]). Subtract two cumulative readings and the slice between them weighs in at about 48.303601%."
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "两个独立方差估计之比，分子与分母自由度为 5 和 12，区间为 (0.7, 2]。拿两次累计概率做减法，夹在这段区间里的约有 48.303601%。"
---

Probability inside the interval ≈ **48.303601%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.48303601
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

At 2, the cumulative share reaches 84.9073921%. Of the original population, 36.6037906% lies at or below 0.7. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 0.7 under `FDistribution(5, 12)`? Would rounding the observations first change the count?
