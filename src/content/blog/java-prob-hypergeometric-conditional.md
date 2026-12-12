---
title: "Hypergeometric distribution — Estimating a tail after the first cutoff"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-09-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **3.357334%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = (1.0 - d.cumulativeProbability(3)) / (1.0 - d.cumulativeProbability(0));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.03357334
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Sizing the share above a cutoff](/blog/java-prob-hypergeometric-exceed/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

The first cut at 0 retains 87.4341291% of all observations. Just 2.9354553% of the original set clears 3. I would label the denominator of 3.3573335% as observations above 0.

## A question to consider

You have 500 observations above 0 under `HypergeometricDistribution(30, 8, 6)`. How many would you expect to clear 3?
