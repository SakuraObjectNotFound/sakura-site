---
title: "Triangular distribution — Probability inside a service window"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-04-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-04-15. First published on 2026-12-12.

A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.cumulativeProbability(8) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.68518519
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Measuring the width of the middle half](/blog/java-prob-triangular-iqr/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
The endpoints are hard bounds in this model. A revised maximum delivery time changes the tail estimate.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
