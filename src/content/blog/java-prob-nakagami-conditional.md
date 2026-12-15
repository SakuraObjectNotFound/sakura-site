---
title: "Nakagami distribution — Estimating a tail after the first cutoff"
description: "A nonnegative signal amplitude with shape two and spread three (thresholds 1 → 2). Past the first gate, the chance of clearing the higher one is about 29.773762%. Count the survivors again."
pubDate: 2026-11-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度，两道门槛为 1 → 2。过了第一关，再过高门槛的把握约有 29.773762%。分母得重新点名。"
---

Conditional probability ≈ **29.773762%**.

## Calculate it in Java
Every observation beyond the upper cut also clears the lower one. Divide the two upper-tail probabilities to condition on the population that qualified.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = (1.0 - d.cumulativeProbability(2)) / (1.0 - d.cumulativeProbability(1));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.29773762
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [Nakagami distribution — Probability inside a service window](/blog/java-prob-nakagami-band/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

The first cut at 1 retains 85.5695198% of all observations. Just 25.4772654% of the original set clears 2. I would label the denominator of 29.7737623% as observations above 1.

## A question to consider

You have 500 observations above 1 under `NakagamiDistribution(2, 3)`. How many would you expect to clear 2?
