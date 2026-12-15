---
title: "UniformReal distribution — Estimating a tail after the first cutoff"
description: "Retry jitter spread uniformly between two and eight seconds (thresholds 3 → 6). Move the starting line up one gate. The conditional chance of clearing the next is about 40%."
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "在 2 到 8 秒之间均匀撒开的重试抖动，两道门槛为 3 → 6。起跑线往前挪一道，越过下一关的条件概率约为 40%。"
---

Conditional probability ≈ **40%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformRealDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformRealDistribution(2, 8);
        double value = (1.0 - d.cumulativeProbability(6)) / (1.0 - d.cumulativeProbability(3));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.40000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformRealDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformRealDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

The first cut at 3 retains 83.3333333% of all observations. Just 33.3333333% of the original set clears 6. I would label the denominator of 40% as observations above 3.

## A question to consider

You have 500 observations above 3 under `UniformRealDistribution(2, 8)`. How many would you expect to clear 6?
