---
title: "Nakagami distribution — Probability inside a service window"
description: "A nonnegative signal amplitude with shape two and spread three. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **60.092254%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.60092254
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [Nakagami distribution — Finding a cutoff for 90% coverage](/blog/java-prob-nakagami-p90/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

At 2, the cumulative share reaches 74.5227346%. Of the original population, 14.4304802% lies at or below 1. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 1 under `NakagamiDistribution(2, 3)`? Would rounding the observations first change the count?
