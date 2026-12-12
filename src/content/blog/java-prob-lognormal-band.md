---
title: "LogNormal distribution — Probability inside a service window"
description: "Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-03-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **38.893803%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = d.cumulativeProbability(10) - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.38893803
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Finding a cutoff for 90% coverage](/blog/java-prob-lognormal-p90/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

At 10, the cumulative share reaches 72.7467038%. Of the original population, 33.8529011% lies at or below 6. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 6 under `LogNormalDistribution(2, 0.5)`? Would rounding the observations first change the count?
