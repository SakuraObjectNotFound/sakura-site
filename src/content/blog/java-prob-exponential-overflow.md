---
title: "Exponential distribution — Converting a tail into an expected count"
description: "Time between arrivals in a stationary queue with a mean gap of six seconds. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-10-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "稳定队列中两次到达的间隔，平均间隔为 6 秒。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Archive date 2026-10-09. First published on 2026-12-12.

Time between arrivals in a stationary queue with a mean gap of six seconds.

## From the modelling assumptions to Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ExponentialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ExponentialDistribution(6);
        double value = 1000 * (1.0 - d.cumulativeProbability(9));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
223.13016015
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ExponentialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ExponentialDistribution.java)
- [Exponential distribution — Estimating a tail after the first cutoff](/blog/java-prob-exponential-conditional/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
The exponential waiting time is memoryless. Scheduled bursts give you a reason to revisit that assumption.

## A question to consider
How would you combine expected counts from a morning shift and an evening shift with different distributions?
