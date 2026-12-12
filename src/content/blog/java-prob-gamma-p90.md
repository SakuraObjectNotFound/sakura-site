---
title: "Gamma distribution — Finding a cutoff for 90% coverage"
description: "Time spent in three independent exponential stages, each averaging two seconds. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **10.64464068**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
10.64464068
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Estimating a tail after the first cutoff](/blog/java-prob-gamma-conditional/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
The second argument is a scale. An events-per-second rate belongs in its reciprocal.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
