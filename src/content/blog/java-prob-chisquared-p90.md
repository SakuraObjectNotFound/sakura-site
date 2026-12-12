---
title: "ChiSquared distribution — Finding a cutoff for 90% coverage"
description: "The sum of squares of six independent standard normal residuals. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "六个独立标准正态残差的平方和。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **10.64464068**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ChiSquaredDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ChiSquaredDistribution(6);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
10.64464068
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ChiSquaredDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ChiSquaredDistribution.java)
- [ChiSquared distribution — Measuring the width of the middle half](/blog/java-prob-chisquared-iqr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Putting the quantile 10.6446407 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 10.6446407 down to a whole number. Would `ChiSquaredDistribution(6)` still cover 90%, and how would you check?
