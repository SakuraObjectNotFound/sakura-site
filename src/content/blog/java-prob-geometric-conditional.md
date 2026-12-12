---
title: "Geometric distribution — Estimating a tail after the first cutoff"
description: "Failures before the first success when each attempt succeeds with probability 0.25. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-04-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **31.640625%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = (1.0 - d.cumulativeProbability(5)) / (1.0 - d.cumulativeProbability(1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.31640625
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Probability inside a service window](/blog/java-prob-geometric-band/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
An immediate success has zero failures. An attempt counter is one higher than a failure counter here.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
