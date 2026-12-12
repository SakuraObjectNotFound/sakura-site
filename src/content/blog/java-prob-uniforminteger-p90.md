---
title: "UniformInteger distribution — Finding a cutoff for 90% coverage"
description: "A scheduler allocating uniformly across integer slots two through eight. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-01-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **8**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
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
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 7 covers 85.7142857%, while 8 covers 100%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `UniformIntegerDistribution(2, 8)`, how many extra exceedances per thousand would you expect if the cutoff fell from 8 to 7?
