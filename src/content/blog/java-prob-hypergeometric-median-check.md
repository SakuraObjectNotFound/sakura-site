---
title: "Hypergeometric distribution — Checking the coverage of a median cutoff"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked. Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage."
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
---

Archive date 2026-07-24. First published on 2026-12-12.

Marked items in a sample of six drawn without replacement from thirty items, eight of them marked.

## From the modelling assumptions to Java
Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.82540525
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Measuring the width of the middle half](/blog/java-prob-hypergeometric-iqr/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Each draw changes the remaining inventory. Replacement matters particularly when a large fraction is inspected.

## A question to consider
If several observations land on the median cutoff, how would you split capacity into two equal groups?
