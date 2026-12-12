---
title: "UniformInteger distribution — Sizing the share above a cutoff"
description: "A scheduler allocating uniformly across integer slots two through eight. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-05-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **42.857143%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = 1.0 - d.cumulativeProbability(5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.42857143
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Measuring the width of the middle half](/blog/java-prob-uniforminteger-iqr/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

The cumulative curve reads 57.1428571% at 5. I would mark the upper tail separately as 42.8571429% so the alert has an unambiguous direction.

## A question to consider

With `UniformIntegerDistribution(2, 8)`, what happens to the expected count above 5 and its share when the sample grows from 100 to 1,000?
