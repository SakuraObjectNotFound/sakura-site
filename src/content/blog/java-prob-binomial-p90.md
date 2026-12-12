---
title: "Binomial distribution — Finding a cutoff for 90% coverage"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

Archive date 2026-10-07. First published on 2026-12-12.

Manual reviews in twelve independent jobs, each with review probability 0.3.

## From the modelling assumptions to Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
6.00000000
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Sizing the share above a cutoff](/blog/java-prob-binomial-exceed/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
A shared provider outage can affect the whole batch and break the independent-trials assumption.

## A question to consider
How would raising coverage to 95% change the cutoff and the remaining workload?
