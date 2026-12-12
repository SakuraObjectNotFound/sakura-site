---
title: "Zipf distribution — Checking the coverage of a median cutoff"
description: "A lookup workload over thirty ranked keys with exponent 1.3. Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage."
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "30 个键按热度排名，指数为 1.3 的查找负载。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
---

Cumulative probability at the median ≈ **51.3867%**.

## Calculate it in Java
Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.51386700
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Ranks start at one. Map unobserved keys explicitly before converting identifiers into ranks.

## A question to consider
If several observations land on the median cutoff, how would you split capacity into two equal groups?
