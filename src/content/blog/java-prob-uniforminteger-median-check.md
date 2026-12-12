---
title: "UniformInteger distribution — Checking the coverage of a median cutoff"
description: "A scheduler allocating uniformly across integer slots two through eight. Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage."
pubDate: 2026-04-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。先求中位门槛，再把门槛送回累计函数。离散分布的台阶可以让实际覆盖率大于请求的 0.5。"
---

Cumulative probability at the median ≈ **57.142857%**.

## Calculate it in Java
Find the median cutoff and feed it back through the cumulative function. Steps in a discrete distribution can produce more than the requested 0.5 coverage.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = d.cumulativeProbability(d.inverseCumulativeProbability(0.5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.57142857
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Probability inside a service window](/blog/java-prob-uniforminteger-band/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 4 covers 42.8571429%, while 5 covers 57.1428571%. This step crosses the 50% target. Report the attained coverage alongside the target.

## A question to consider

Under `UniformIntegerDistribution(2, 8)`, how many extra exceedances per thousand would you expect if the cutoff fell from 5 to 4?
