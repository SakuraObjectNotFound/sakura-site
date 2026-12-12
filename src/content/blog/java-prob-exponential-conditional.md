---
title: "Exponential distribution — Estimating a tail after the first cutoff"
description: "Time between arrivals in a stationary queue with a mean gap of six seconds. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-09-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "稳定队列中两次到达的间隔，平均间隔为 6 秒。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **36.787944%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = (1.0 - d.cumulativeProbability(9)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.36787944
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [Exponential distribution — Finding a cutoff for 90% coverage](/blog/java-prob-exponential-p90/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

The first cut at 3 retains 60.653066% of all observations. Just 22.313016% of the original set clears 9. I would label the denominator of 36.7879441% as observations above 3.

## A question to consider

You have 500 observations above 3 under `ExponentialDistribution(6)`. How many would you expect to clear 9?
