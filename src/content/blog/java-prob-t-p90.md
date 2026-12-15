---
title: "T distribution — Finding a cutoff for 90% coverage"
description: "A reference distribution for a standardised mean error with seven degrees of freedom. Start from 90% and work backwards. The 90th percentile is about 1.41492393."
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "七个自由度下标准化均值误差的参考分布。从九成这个目标倒着找门槛，找到的第 90 百分位约为 1.41492393。"
---

90th percentile ≈ **1.41492393**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
1.41492393
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [T distribution — Measuring the width of the middle half](/blog/java-prob-t-iqr/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Putting the quantile 1.4149239 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 1.4149239 down to a whole number. Would `TDistribution(7)` still cover 90%, and how would you check?
