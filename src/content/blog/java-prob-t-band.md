---
title: "T distribution — Probability inside a service window"
description: "A reference distribution for a standardised mean error with seven degrees of freedom. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-08-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "七个自由度下标准化均值误差的参考分布。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **78.1882%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(-1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.78188200
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [T distribution — Sizing the share above a cutoff](/blog/java-prob-t-exceed/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

At 2, the cumulative share reaches 95.7190336%. Of the original population, 17.5308331% lies at or below -1. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include -1 under `TDistribution(7)`? Would rounding the observations first change the count?
