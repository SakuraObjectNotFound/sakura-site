---
title: "Logistic distribution — Estimating a tail after the first cutoff"
description: "A continuous threshold model centred at five with scale 1.5. Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified."
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "中位数为 5、尺度为 1.5 的连续阈值模型。所有已经超过较高门槛的观测也超过较低门槛。用两次上尾之比，分母只统计已经入选的观测。"
---

Conditional probability ≈ **31.571172%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = (1.0 - d.cumulativeProbability(7)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.31571172
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [Logistic distribution — Measuring the width of the middle half](/blog/java-prob-logistic-iqr/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

The first cut at 4 retains 66.0756369% of all observations. Just 20.8608527% of the original set clears 7. I would label the denominator of 31.5711716% as observations above 4.

## A question to consider

You have 500 observations above 4 under `LogisticDistribution(5, 1.5)`. How many would you expect to clear 7?
