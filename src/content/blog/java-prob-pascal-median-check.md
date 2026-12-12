---
title: "Pascal distribution — Checking the coverage of a median cutoff"
description: "Failures before three successes with per-attempt success probability 0.4. Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage."
pubDate: 2026-02-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
---

Cumulative probability at the median ≈ **58.0096%**.

## Calculate it in Java
Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.58009600
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Measuring the width of the middle half](/blog/java-prob-pascal-iqr/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
This axis counts failures. Add the three successes when converting it into a workload of attempts.

## A question to consider
If several observations land on the median cutoff, how would you split capacity into two equal groups?
