---
title: "Cauchy distribution — Sizing the share above a cutoff"
description: "A heavy-tailed residual with location zero and scale one for testing a tail budget. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为零、尺度为一的重尾残差，用来检验尾部预算。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **25%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.CauchyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new CauchyDistribution(0, 1);
        double value = 1.0 - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.25000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · CauchyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/CauchyDistribution.java)
- [Cauchy distribution — Converting a tail into an expected count](/blog/java-prob-cauchy-overflow/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

The cumulative curve reads 75% at 1. I would mark the upper tail separately as 25% so the alert has an unambiguous direction.

## A question to consider

With `CauchyDistribution(0, 1)`, what happens to the expected count above 1 and its share when the sample grows from 100 to 1,000?
