---
title: "T distribution — Sizing the share above a cutoff"
description: "A reference distribution for a standardised mean error with seven degrees of freedom. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-07-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "七个自由度下标准化均值误差的参考分布。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **17.530833%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.TDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new TDistribution(7);
        double value = 1.0 - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.17530833
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · TDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/TDistribution.java)
- [T distribution — Finding a cutoff for 90% coverage](/blog/java-prob-t-p90/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The cumulative curve reads 82.4691669% at 1. I would mark the upper tail separately as 17.5308331% so the alert has an unambiguous direction.

## A question to consider

With `TDistribution(7)`, what happens to the expected count above 1 and its share when the sample grows from 100 to 1,000?
