---
title: "Normal distribution — Sizing the share above a cutoff"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **40.129367%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = 1.0 - d.cumulativeProbability(12.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.40129367
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [Normal distribution — Converting a tail into an expected count](/blog/java-prob-normal-overflow/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

The cumulative curve reads 59.8706326% at 12.5. I would mark the upper tail separately as 40.1293674% so the alert has an unambiguous direction.

## A question to consider

With `NormalDistribution(12, 2)`, what happens to the expected count above 12.5 and its share when the sample grows from 100 to 1,000?
