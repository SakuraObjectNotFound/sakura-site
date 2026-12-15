---
title: "Weibull distribution — Estimating a tail after the first cutoff"
description: "A component lifetime model with shape 1.6 and scale eight hours (thresholds 4 → 10). Recalculate the odds for the shortlist and the conditional probability comes to about 33.313705%."
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型，两道门槛为 4 → 10。入围以后再算胜率，这道条件概率题约得 33.313705%。"
---

Conditional probability ≈ **33.313705%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = (1.0 - d.cumulativeProbability(10)) / (1.0 - d.cumulativeProbability(4));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.33313705
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Finding a cutoff for 90% coverage](/blog/java-prob-weibull-p90/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

The first cut at 4 retains 71.9012183% of all observations. Just 23.9529598% of the original set clears 10. I would label the denominator of 33.3137051% as observations above 4.

## A question to consider

You have 500 observations above 4 under `WeibullDistribution(1.6, 8)`. How many would you expect to clear 10?
