---
title: "Laplace distribution — Estimating a tail after the first cutoff"
description: "A positional residual centred at zero with scale two pixels. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-08-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "以零为中心、尺度为 2 像素的位置残差。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-08-22. First published on 2026-12-12.

A positional residual centred at zero with scale two pixels.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = (1.0 - d.cumulativeProbability(3)) / (1.0 - d.cumulativeProbability(-2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.13671181
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [Laplace distribution — Probability inside a service window](/blog/java-prob-laplace-band/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Positive and negative errors cancel in the mean. Inspect each tail to preserve the direction of the miss.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
