---
title: "Triangular distribution — Sizing the share above a cutoff"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-06-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **46.296296%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.46296296
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Probability inside a service window](/blog/java-prob-triangular-band/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

The cumulative curve reads 53.7037037% at 6. I would mark the upper tail separately as 46.2962963% so the alert has an unambiguous direction.

## A question to consider

With `TriangularDistribution(2, 5, 11)`, what happens to the expected count above 6 and its share when the sample grows from 100 to 1,000?
