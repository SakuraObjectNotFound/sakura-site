---
title: "Poisson distribution — Sizing the share above a cutoff"
description: "Messages per fixed window with a mean of four. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-01-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "固定窗口内的消息条数，平均每窗 4 条。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **37.116306%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = 1.0 - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.37116306
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

The cumulative curve reads 62.8836935% at 4. I would mark the upper tail separately as 37.1163065% so the alert has an unambiguous direction.

## A question to consider

With `PoissonDistribution(4)`, what happens to the expected count above 4 and its share when the sample grows from 100 to 1,000?
