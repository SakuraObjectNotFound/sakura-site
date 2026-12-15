---
title: "UniformReal distribution — Sizing the share above a cutoff"
description: "Retry jitter spread uniformly between two and eight seconds (threshold 4.5). Take attendance in the right tail. About 58.333333% lies beyond the cutoff."
pubDate: 2026-05-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动，阈值为 4.5。给分布的右尾点名，超过门槛的概率约 58.333333%。"
---

Probability above the cutoff ≈ **58.333333%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = 1.0 - d.cumulativeProbability(4.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.58333333
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [UniformReal distribution — Converting a tail into an expected count](/blog/java-prob-uniformreal-overflow/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

The cumulative curve reads 41.6666667% at 4.5. I would mark the upper tail separately as 58.3333333% so the alert has an unambiguous direction.

## A question to consider

With `UniformRealDistribution(2, 8)`, what happens to the expected count above 4.5 and its share when the sample grows from 100 to 1,000?
