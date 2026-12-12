---
title: "Triangular distribution — Estimating a tail after the first cutoff"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-10-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **19.565217%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = (1.0 - d.cumulativeProbability(8)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.19565217
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Finding a cutoff for 90% coverage](/blog/java-prob-triangular-p90/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

The first cut at 4 retains 85.1851852% of all observations. Just 16.6666667% of the original set clears 8. I would label the denominator of 19.5652174% as observations above 4.

## A question to consider

You have 500 observations above 4 under `TriangularDistribution(2, 5, 11)`. How many would you expect to clear 8?
