---
title: "Beta distribution — Estimating a tail after the first cutoff"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-08-07. First published on 2026-12-12.

A conversion fraction bounded by zero and one, with shape parameters two and five.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = (1.0 - d.cumulativeProbability(0.5)) / (1.0 - d.cumulativeProbability(0.2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.16689301
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Converting a tail into an expected count](/blog/java-prob-beta-overflow/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
This describes uncertainty about the fraction. A future success count also depends on the batch size.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
