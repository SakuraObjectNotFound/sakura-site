---
title: "UniformInteger distribution — Probability inside a service window"
description: "A scheduler allocating uniformly across integer slots two through eight. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **42.857143%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.42857143
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Finding a cutoff for 90% coverage](/blog/java-prob-uniforminteger-p90/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

At 6, the cumulative share reaches 71.4285714%. Of the original population, 28.5714286% lies at or below 3. Subtracting the two readings isolates the interval.Exactly 14.2857143% of the mass sits at 3.

## A question to consider

For `UniformIntegerDistribution(2, 8)`, what probability would you report if the lower endpoint 3 counted too?
