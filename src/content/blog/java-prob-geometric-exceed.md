---
title: "Geometric distribution — Sizing the share above a cutoff"
description: "Failures before the first success when each attempt succeeds with probability 0.25. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "单次成功率 0.25 时，第一次成功前累计的失败次数。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **31.640625%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GeometricDistribution(0.25);
        double value = 1.0 - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.31640625
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GeometricDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

The cumulative curve reads 68.359375% at 3. I would mark the upper tail separately as 31.640625% so the alert has an unambiguous direction.

## A question to consider

With `GeometricDistribution(0.25)`, what happens to the expected count above 3 and its share when the sample grows from 100 to 1,000?
