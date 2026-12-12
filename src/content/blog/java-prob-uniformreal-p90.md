---
title: "UniformReal distribution — Finding a cutoff for 90% coverage"
description: "Retry jitter spread uniformly between two and eight seconds. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-08-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

Archive date 2026-08-05. First published on 2026-12-12.

Retry jitter spread uniformly between two and eight seconds.

## From the modelling assumptions to Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
7.40000000
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [UniformReal distribution — Measuring the width of the middle half](/blog/java-prob-uniformreal-iqr/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Timer resolution collapses continuous delays into buckets. Collision rates also depend on the bucket width.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
