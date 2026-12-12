---
title: "Geometric distribution — Probability inside a service window"
description: "Failures before the first success when each attempt succeeds with probability 0.25. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-03-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-03-29. First published on 2026-12-12.

Failures before the first success when each attempt succeeds with probability 0.25.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.38452148
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Sizing the share above a cutoff](/blog/java-prob-geometric-exceed/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
An immediate success has zero failures. An attempt counter is one higher than a failure counter here.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
