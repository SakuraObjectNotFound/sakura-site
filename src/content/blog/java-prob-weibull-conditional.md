---
title: "Weibull distribution — Estimating a tail after the first cutoff"
description: "A component lifetime model with shape 1.6 and scale eight hours. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-11-28. First published on 2026-12-12.

A component lifetime model with shape 1.6 and scale eight hours.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = (1.0 - d.cumulativeProbability(10)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.33313705
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Finding a cutoff for 90% coverage](/blog/java-prob-weibull-p90/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
A shape above one gives an increasing hazard. Batch replacements change which ages appear in subsequent observations.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
