---
title: "T distribution — Estimating a tail after the first cutoff"
description: "A reference distribution for a standardised mean error with seven degrees of freedom. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "七个自由度下标准化均值误差的参考分布。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **5.19099%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(-1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.05190990
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

The first cut at -1 retains 82.4691669% of all observations. Just 4.2809664% of the original set clears 2. I would label the denominator of 5.1909903% as observations above -1.

## A question to consider

You have 500 observations above -1 under `TDistribution(7)`. How many would you expect to clear 2?
