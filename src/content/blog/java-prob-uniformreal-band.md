---
title: "UniformReal distribution — Probability inside a service window"
description: "Retry jitter spread uniformly between two and eight seconds. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-12-08. First published on 2026-12-12.

Retry jitter spread uniformly between two and eight seconds.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = d.cumulativeProbability(6) - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.50000000
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [UniformReal distribution — Finding a cutoff for 90% coverage](/blog/java-prob-uniformreal-p90/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Timer resolution collapses continuous delays into buckets. Collision rates also depend on the bucket width.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
