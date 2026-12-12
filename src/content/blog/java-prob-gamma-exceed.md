---
title: "Gamma distribution — Sizing the share above a cutoff"
description: "Time spent in three independent exponential stages, each averaging two seconds. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **42.319008%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.42319008
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Finding a cutoff for 90% coverage](/blog/java-prob-gamma-p90/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

The cumulative curve reads 57.6809919% at 6. I would mark the upper tail separately as 42.3190081% so the alert has an unambiguous direction.

The numbers agree with the [chi-square example with six degrees of freedom](/blog/java-prob-chisquared-exceed/). A gamma distribution with shape 3 and scale 2 is precisely that chi-square distribution.

## A question to consider

With `GammaDistribution(3, 2)`, what happens to the expected count above 6 and its share when the sample grows from 100 to 1,000?
