---
title: "Pareto distribution — Estimating a tail after the first cutoff"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-07-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **12.5%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = (1.0 - d.cumulativeProbability(5)) / (1.0 - d.cumulativeProbability(2.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.12500000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The first cut at 2.5 retains 51.2% of all observations. Just 6.4% of the original set clears 5. I would label the denominator of 12.5% as observations above 2.5.

## A question to consider

You have 500 observations above 2.5 under `ParetoDistribution(2, 3)`. How many would you expect to clear 5?
