---
title: "Binomial distribution — Estimating a tail after the first cutoff"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Archive date 2026-03-07. First published on 2026-12-12.

Manual reviews in twelve independent jobs, each with review probability 0.3.

## From the modelling assumptions to Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.05166172
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Probability inside a service window](/blog/java-prob-binomial-band/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
A shared provider outage can affect the whole batch and break the independent-trials assumption.

## A question to consider
As the first cut moves up, how many observations would you need to estimate the smaller denominator?
