---
title: "LogNormal distribution — Estimating a tail after the first cutoff"
description: "Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale (thresholds 6 → 10). Move the starting line up one gate. The conditional chance of clearing the next is about 41.201045%."
pubDate: 2026-10-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5，两道门槛为 6 → 10。起跑线往前挪一道，越过下一关的条件概率约为 41.201045%。"
---

Conditional probability ≈ **41.201045%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = (1.0 - d.cumulativeProbability(10)) / (1.0 - d.cumulativeProbability(6));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.41201045
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Converting a tail into an expected count](/blog/java-prob-lognormal-overflow/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

The first cut at 6 retains 66.1470989% of all observations. Just 27.2532962% of the original set clears 10. I would label the denominator of 41.2010453% as observations above 6.

## A question to consider

You have 500 observations above 6 under `LogNormalDistribution(2, 0.5)`. How many would you expect to clear 10?
