---
title: "Gumbel distribution — Finding a cutoff for 90% coverage"
description: "A model for block maxima with location ten and scale two. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-10-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **14.50073465**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
14.50073465
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [Gumbel distribution — Measuring the width of the middle half](/blog/java-prob-gumbel-iqr/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Maxima depend on block length. Minute-level and hourly maxima support different fitted parameters.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
