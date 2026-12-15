---
title: "Pareto distribution — Converting a tail into an expected count"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three (cutoff 5). Budget for a thousand trials and the expected overrun count lands near 64."
pubDate: 2026-10-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型，超限门槛为 5。给一千次试验备本账，超限次数的期望约为 64。"
---

Expected count per 1,000 trials ≈ **64**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = 1000 * (1.0 - d.cumulativeProbability(5));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
64.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [Pareto distribution — Finding a cutoff for 90% coverage](/blog/java-prob-pareto-p90/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each window has a 6.4% chance of exceeding 5. Scaling to 250 windows gives an expected count of 16. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `ParetoDistribution(2, 3)`. What is the expected total for the day?
