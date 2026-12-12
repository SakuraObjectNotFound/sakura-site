---
title: "Poisson distribution — Finding a cutoff for 90% coverage"
description: "Messages per fixed window with a mean of four. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-05-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "固定窗口内的消息条数，平均每窗 4 条。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **7**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
7.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [Poisson distribution — Probability inside a service window](/blog/java-prob-poisson-band/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 6 covers 88.9326022%, while 7 covers 94.8866384%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `PoissonDistribution(4)`, how many extra exceedances per thousand would you expect if the cutoff fell from 7 to 6?
