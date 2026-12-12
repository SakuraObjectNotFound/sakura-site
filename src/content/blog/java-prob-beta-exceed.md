---
title: "Beta distribution — Sizing the share above a cutoff"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **42.0175%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = 1.0 - d.cumulativeProbability(0.3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.42017500
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Measuring the width of the middle half](/blog/java-prob-beta-iqr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

The cumulative curve reads 57.9825% at 0.3. I would mark the upper tail separately as 42.0175% so the alert has an unambiguous direction.

## A question to consider

With `BetaDistribution(2, 5)`, what happens to the expected count above 0.3 and its share when the sample grows from 100 to 1,000?
