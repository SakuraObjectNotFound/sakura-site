---
title: "Levy distribution — Estimating a tail after the first cutoff"
description: "A one-sided heavy-tail waiting model with location zero and scale one. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "起点 0、尺度 1 的单侧重尾等待模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **49.859868%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = (1.0 - d.cumulativeProbability(4)) / (1.0 - d.cumulativeProbability(0.7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.49859868
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [Levy distribution — Probability inside a service window](/blog/java-prob-levy-band/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

The first cut at 0.7 retains 76.8002276% of all observations. Just 38.2924923% of the original set clears 4. I would label the denominator of 49.8598682% as observations above 0.7.

## A question to consider

You have 500 observations above 0.7 under `LevyDistribution(0, 1)`. How many would you expect to clear 4?
