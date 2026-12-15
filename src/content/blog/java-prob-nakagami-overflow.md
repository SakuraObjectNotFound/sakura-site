---
title: "Nakagami distribution — Converting a tail into an expected count"
description: "A nonnegative signal amplitude with shape two and spread three (cutoff 2). How many overruns in a thousand trials? About 254.77265448 on average. Individual runs can improvise."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度，超限门槛为 2。一千次里能超限几回？平均约 254.77265448 次，单轮账单可不会照抄。"
---

Expected count per 1,000 trials ≈ **254.77265448**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = 1000 * (1.0 - d.cumulativeProbability(2));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
254.77265448
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Each window has a 25.4772654% chance of exceeding 2. Scaling to 250 windows gives an expected count of 63.6931636. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `NakagamiDistribution(2, 3)`. What is the expected total for the day?
