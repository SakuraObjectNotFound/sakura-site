---
title: "Pascal distribution — Sizing the share above a cutoff"
description: "Failures before three successes with per-attempt success probability 0.4. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **41.9904%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = 1.0 - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.41990400
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Converting a tail into an expected count](/blog/java-prob-pascal-overflow/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

The cumulative curve reads 58.0096% at 4. I would mark the upper tail separately as 41.9904% so the alert has an unambiguous direction.

## A question to consider

With `PascalDistribution(3, 0.4)`, what happens to the expected count above 4 and its share when the sample grows from 100 to 1,000?
