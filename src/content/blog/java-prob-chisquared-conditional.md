---
title: "ChiSquared distribution — Estimating a tail after the first cutoff"
description: "The sum of squares of six independent standard normal residuals. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-07-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "六个独立标准正态残差的平方和。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-07-11. First published on 2026-12-12.

The sum of squares of six independent standard normal residuals.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = (1.0 - d.cumulativeProbability(9)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.21459943
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [ChiSquared distribution — Probability inside a service window](/blog/java-prob-chisquared-band/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Correlation breaks the six-degree-of-freedom interpretation. Check how residuals were sampled and standardised.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
