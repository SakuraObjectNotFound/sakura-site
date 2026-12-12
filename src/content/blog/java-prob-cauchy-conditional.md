---
title: "Cauchy distribution — Estimating a tail after the first cutoff"
description: "A heavy-tailed residual with location zero and scale one for testing a tail budget. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-11-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为零、尺度为一的重尾残差，用来检验尾部预算。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **19.677816%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.CauchyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new CauchyDistribution(0, 1);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(-1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.19677816
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · CauchyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/CauchyDistribution.java)
- [Cauchy distribution — Sizing the share above a cutoff](/blog/java-prob-cauchy-exceed/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

The first cut at -1 retains 75% of all observations. Just 14.7583618% of the original set clears 2. I would label the denominator of 19.6778157% as observations above -1.

## A question to consider

You have 500 observations above -1 under `CauchyDistribution(0, 1)`. How many would you expect to clear 2?
