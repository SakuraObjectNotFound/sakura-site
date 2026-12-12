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

Archive date 2026-07-19. First published on 2026-12-12.

A heavy-tail model for objects at least 2 MB in size, with shape three.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
The lower bound defines the population. Smaller files need their own count in a storage estimate.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
