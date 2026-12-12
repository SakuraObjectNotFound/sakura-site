---
title: "Geometric distribution — Finding a cutoff for 90% coverage"
description: "Failures before the first success when each attempt succeeds with probability 0.25. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-05-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

Archive date 2026-05-19. First published on 2026-12-12.

Failures before the first success when each attempt succeeds with probability 0.25.

## From the modelling assumptions to Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
8.00000000
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Converting a tail into an expected count](/blog/java-prob-geometric-overflow/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
An immediate success has zero failures. An attempt counter is one higher than a failure counter here.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
