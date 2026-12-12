---
title: "LogNormal distribution — Converting a tail into an expected count"
description: "Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale. Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity."
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。把每次超限的指示变量相加。若每次的边际概率相同，期望总数等于规模乘以单次概率，日与日之间的波动另算。"
---

Archive date 2026-09-06. First published on 2026-12-12.

Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale.

## From the modelling assumptions to Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = 1000 * (1.0 - d.cumulativeProbability(10));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
272.53296168
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Probability inside a service window](/blog/java-prob-lognormal-band/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
The parameters live on the log scale. Entering the arithmetic mean of the byte counts would move the entire curve.

## A question to consider
How would you combine expected counts from a morning shift and an evening shift with different distributions?
