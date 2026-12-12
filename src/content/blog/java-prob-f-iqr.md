---
title: "F distribution — Measuring the width of the middle half"
description: "A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-03-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "两个独立方差估计之比，分子与分母自由度为 5 和 12。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Archive date 2026-03-28. First published on 2026-12-12.

A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom.

## From the modelling assumptions to Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
1.00917356
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F distribution — Probability inside a service window](/blog/java-prob-f-band/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
Swapping the two estimates takes the reciprocal and swaps the degrees of freedom. Put their order in the column name.

## A question to consider
If two batches have the same interquartile range, which location statistic reveals a shift?
