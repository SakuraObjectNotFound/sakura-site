---
title: "Pareto distribution — Probability inside a service window"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **44.8%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(2.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.44800000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [Pareto distribution — Measuring the width of the middle half](/blog/java-prob-pareto-iqr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

At 5, the cumulative share reaches 93.6%. Of the original population, 48.8% lies at or below 2.5. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 2.5 under `ParetoDistribution(2, 3)`? Would rounding the observations first change the count?
