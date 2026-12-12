---
title: "UniformInteger distribution — Estimating a tail after the first cutoff"
description: "A scheduler allocating uniformly across integer slots two through eight. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-09-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **40%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.40000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Sizing the share above a cutoff](/blog/java-prob-uniforminteger-exceed/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

The first cut at 3 retains 71.4285714% of all observations. Just 28.5714286% of the original set clears 6. I would label the denominator of 40% as observations above 3.

## A question to consider

You have 500 observations above 3 under `UniformIntegerDistribution(2, 8)`. How many would you expect to clear 6?
