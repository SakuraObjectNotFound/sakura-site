---
title: "Weibull distribution — Finding a cutoff for 90% coverage"
description: "A component lifetime model with shape 1.6 and scale eight hours. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

Archive date 2026-11-09. First published on 2026-12-12.

A component lifetime model with shape 1.6 and scale eight hours.

## From the modelling assumptions to Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
13.47332520
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Probability inside a service window](/blog/java-prob-weibull-band/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
A shape above one gives an increasing hazard. Batch replacements change which ages appear in subsequent observations.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
