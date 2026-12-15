---
title: "Gamma distribution — Estimating a tail after the first cutoff"
description: "Time spent in three independent exponential stages, each averaging two seconds (thresholds 4 → 8). Poll only those above the lower threshold. About 35.187174% also clear the higher one."
pubDate: 2026-11-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "三个独立指数等待阶段，每阶段的平均时长是 2 秒，两道门槛为 4 → 8。只让已越过低门槛的样本投票，约 35.187174% 还能越过高门槛。"
---

Conditional probability ≈ **35.187174%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GammaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GammaDistribution(3, 2);
        double value = (1.0 - d.cumulativeProbability(8)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.35187174
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GammaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GammaDistribution.java)
- [Gamma distribution — Measuring the width of the middle half](/blog/java-prob-gamma-iqr/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

The first cut at 4 retains 67.6676416% of all observations. Just 23.8103306% of the original set clears 8. I would label the denominator of 35.1871736% as observations above 4.

## A question to consider

You have 500 observations above 4 under `GammaDistribution(3, 2)`. How many would you expect to clear 8?
