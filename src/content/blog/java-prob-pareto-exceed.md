---
title: "Pareto distribution — Sizing the share above a cutoff"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-09-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Probability above the cutoff ≈ **29.62963%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = 1.0 - d.cumulativeProbability(3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.29629630
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [Pareto distribution — Estimating a tail after the first cutoff](/blog/java-prob-pareto-conditional/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

The cumulative curve reads 70.3703704% at 3. I would mark the upper tail separately as 29.6296296% so the alert has an unambiguous direction.

## A question to consider

With `ParetoDistribution(2, 3)`, what happens to the expected count above 3 and its share when the sample grows from 100 to 1,000?
