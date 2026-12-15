---
title: "Gumbel distribution — Estimating a tail after the first cutoff"
description: "A model for block maxima with location ten and scale two (thresholds 9 → 14). Recalculate the odds for the shortlist and the conditional probability comes to about 15.671202%."
pubDate: 2026-03-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型，两道门槛为 9 → 14。入围以后再算胜率，这道条件概率题约得 15.671202%。"
---

Conditional probability ≈ **15.671202%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = (1.0 - d.cumulativeProbability(14)) / (1.0 - d.cumulativeProbability(9));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.15671202
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [Gumbel distribution — Probability inside a service window](/blog/java-prob-gumbel-band/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

The first cut at 9 retains 80.7704354% of all observations. Just 12.6576982% of the original set clears 14. I would label the denominator of 15.6712021% as observations above 9.

## A question to consider

You have 500 observations above 9 under `GumbelDistribution(10, 2)`. How many would you expect to clear 14?
