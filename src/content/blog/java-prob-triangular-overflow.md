---
title: "Triangular distribution — Converting a tail into an expected count"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-01-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Archive date 2026-01-28. First published on 2026-12-12.

A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven.

## From the modelling assumptions to Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = 1000 * (1.0 - d.cumulativeProbability(8));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
166.66666667
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
The endpoints are hard bounds in this model. A revised maximum delivery time changes the tail estimate.

## A question to consider
How would you combine expected counts from a morning shift and an evening shift with different distributions?
