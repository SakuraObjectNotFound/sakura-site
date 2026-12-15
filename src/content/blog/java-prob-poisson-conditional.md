---
title: "Poisson distribution — Estimating a tail after the first cutoff"
description: "Messages per fixed window with a mean of four (thresholds 2 → 6). Recalculate the odds for the shortlist and the conditional probability comes to about 14.526113%."
pubDate: 2026-02-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "固定窗口内的消息条数，平均每窗 4 条，两道门槛为 2 → 6。入围以后再算胜率，这道条件概率题约得 14.526113%。"
---

Conditional probability ≈ **14.526113%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PoissonDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PoissonDistribution(4);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.14526113
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PoissonDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PoissonDistribution.java)
- [Poisson distribution — Sizing the share above a cutoff](/blog/java-prob-poisson-exceed/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

The first cut at 2 retains 76.1896694% of all observations. Just 11.0673978% of the original set clears 6. I would label the denominator of 14.5261135% as observations above 2.

## A question to consider

You have 500 observations above 2 under `PoissonDistribution(4)`. How many would you expect to clear 6?
