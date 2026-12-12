---
title: "UniformReal distribution — Sizing the share above a cutoff"
description: "Retry jitter spread uniformly between two and eight seconds. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-05-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Archive date 2026-05-22. First published on 2026-12-12.

Retry jitter spread uniformly between two and eight seconds.

## From the modelling assumptions to Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = 1.0 - d.cumulativeProbability(4.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.58333333
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [UniformReal distribution — Converting a tail into an expected count](/blog/java-prob-uniformreal-overflow/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Timer resolution collapses continuous delays into buckets. Collision rates also depend on the bucket width.

## A question to consider
Which comparison should trigger an alert when the threshold itself is a common observation?
