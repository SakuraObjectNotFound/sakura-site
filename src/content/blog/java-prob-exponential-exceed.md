---
title: "Exponential distribution — Sizing the share above a cutoff"
description: "Time between arrivals in a stationary queue with a mean gap of six seconds. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-05-30
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "稳定队列中两次到达的间隔，平均间隔为 6 秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **43.459821%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

Save this as `Demo.java` and run `jbang Demo.java` with JDK 17. JBang downloads the dependencies listed at the top on the first run.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = 1.0 - d.cumulativeProbability(5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.43459821
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [Exponential distribution — Measuring the width of the middle half](/blog/java-prob-exponential-iqr/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
The exponential waiting time is memoryless. Scheduled bursts give you a reason to revisit that assumption.

## A question to consider
Which comparison should trigger an alert when the threshold itself is a common observation?
