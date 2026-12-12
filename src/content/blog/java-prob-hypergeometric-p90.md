---
title: "Hypergeometric distribution — Finding a cutoff for 90% coverage"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-07-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **3**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
3.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Checking the coverage of a median cutoff](/blog/java-prob-hypergeometric-median-check/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 2 covers 82.5405246%, while 3 covers 97.0645447%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `HypergeometricDistribution(30, 8, 6)`, how many extra exceedances per thousand would you expect if the cutoff fell from 3 to 2?
