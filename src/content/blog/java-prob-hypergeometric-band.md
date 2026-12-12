---
title: "Hypergeometric distribution — Probability inside a service window"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **84.498674%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.cumulativeProbability(3) - d.cumulativeProbability(0);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.84498674
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Finding a cutoff for 90% coverage](/blog/java-prob-hypergeometric-p90/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

At 3, the cumulative share reaches 97.0645447%. Of the original population, 12.5658709% lies at or below 0. Subtracting the two readings isolates the interval.Exactly 12.5658709% of the mass sits at 0.

## A question to consider

For `HypergeometricDistribution(30, 8, 6)`, what probability would you report if the lower endpoint 0 counted too?
