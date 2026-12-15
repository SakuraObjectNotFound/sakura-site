---
title: "Logistic distribution — Converting a tail into an expected count"
description: "A continuous threshold model centred at five with scale 1.5 (cutoff 7). Budget for a thousand trials and the expected overrun count lands near 208.60852733."
pubDate: 2026-10-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "中位数为 5、尺度为 1.5 的连续阈值模型，超限门槛为 7。给一千次试验备本账，超限次数的期望约为 208.60852733。"
---

Expected count per 1,000 trials ≈ **208.60852733**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = 1000 * (1.0 - d.cumulativeProbability(7));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
208.60852733
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [Logistic distribution — Finding a cutoff for 90% coverage](/blog/java-prob-logistic-p90/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each window has a 20.8608527% chance of exceeding 7. Scaling to 250 windows gives an expected count of 52.1521318. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `LogisticDistribution(5, 1.5)`. What is the expected total for the day?
