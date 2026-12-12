---
title: "Gamma distribution — Estimating a tail after the first cutoff"
description: "Time spent in three independent exponential stages, each averaging two seconds. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **35.187174%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = (1.0 - d.cumulativeProbability(8)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.35187174
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Measuring the width of the middle half](/blog/java-prob-gamma-iqr/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
The second argument is a scale. An events-per-second rate belongs in its reciprocal.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
