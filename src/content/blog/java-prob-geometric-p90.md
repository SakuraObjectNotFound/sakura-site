---
title: "Geometric distribution — Finding a cutoff for 90% coverage"
description: "Failures before the first success when each attempt succeeds with probability 0.25. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-05-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **8**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
8.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [Geometric distribution — Converting a tail into an expected count](/blog/java-prob-geometric-overflow/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 7 covers 89.9887085%, while 8 covers 92.4915314%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `GeometricDistribution(0.25)`, how many extra exceedances per thousand would you expect if the cutoff fell from 8 to 7?
