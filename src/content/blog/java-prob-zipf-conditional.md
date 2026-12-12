---
title: "Zipf distribution — Estimating a tail after the first cutoff"
description: "A lookup workload over thirty ranked keys with exponent 1.3. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-06-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "30 个键按热度排名，指数为 1.3 的查找负载。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-06-09. First published on 2026-12-12.

A lookup workload over thirty ranked keys with exponent 1.3.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.46991685
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [Zipf distribution — Checking the coverage of a median cutoff](/blog/java-prob-zipf-median-check/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections
Ranks start at one. Map unobserved keys explicitly before converting identifiers into ranks.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
