---
title: "Pascal distribution — Finding a cutoff for 90% coverage"
description: "Failures before three successes with per-attempt success probability 0.4. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **9**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
9.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Sizing the share above a cutoff](/blog/java-prob-pascal-exceed/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 8 covers 88.1083187%, while 9 covers 91.6556677%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `PascalDistribution(3, 0.4)`, how many extra exceedances per thousand would you expect if the cutoff fell from 9 to 8?
