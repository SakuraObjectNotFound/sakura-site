---
title: "Triangular distribution — Finding a cutoff for 90% coverage"
description: "A lead-time estimate with a minimum of two days, a mode of five and a maximum of eleven. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-07-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "用最短 2 天、最常见 5 天、最长 11 天估计交付周期。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **8.67620999**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TriangularDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TriangularDistribution(2, 5, 11);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
8.67620999
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TriangularDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TriangularDistribution.java)
- [Triangular distribution — Sizing the share above a cutoff](/blog/java-prob-triangular-exceed/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Putting the quantile 8.67621 back through the cumulative function gives about 90% coverage. If the service stores only whole numbers, I would repeat that check with the stored cutoff.

## A question to consider

Round the cutoff 8.67621 down to a whole number. Would `TriangularDistribution(2, 5, 11)` still cover 90%, and how would you check?
