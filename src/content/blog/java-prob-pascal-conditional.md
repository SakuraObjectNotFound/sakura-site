---
title: "Pascal distribution — Estimating a tail after the first cutoff"
description: "Failures before three successes with per-attempt success probability 0.4. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **24.509165%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.24509165
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Probability inside a service window](/blog/java-prob-pascal-band/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

The first cut at 2 retains 68.256% of all observations. Just 16.7289754% of the original set clears 7. I would label the denominator of 24.5091646% as observations above 2.

## A question to consider

You have 500 observations above 2 under `PascalDistribution(3, 0.4)`. How many would you expect to clear 7?
