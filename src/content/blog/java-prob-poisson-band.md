---
title: "Poisson distribution — Probability inside a service window"
description: "Messages per fixed window with a mean of four. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "固定窗口内的消息条数，平均每窗 4 条。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **65.122272%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.65122272
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [Poisson distribution — Estimating a tail after the first cutoff](/blog/java-prob-poisson-conditional/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

At 6, the cumulative share reaches 88.9326022%. Of the original population, 23.8103306% lies at or below 2. Subtracting the two readings isolates the interval.Exactly 14.6525111% of the mass sits at 2.

## A question to consider

For `PoissonDistribution(4)`, what probability would you report if the lower endpoint 2 counted too?
