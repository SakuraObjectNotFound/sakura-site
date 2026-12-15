---
title: "UniformInteger distribution — Converting a tail into an expected count"
description: "A scheduler allocating uniformly across integer slots two through eight (cutoff 6). Scale the probability up to a thousand trials. Pencil in about 285.71428571 overruns."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "调度器在整数槽位 2 到 8 之间等概率分配，超限门槛为 6。把超限概率放大一千倍，就有了每千次约 285.71428571 次的心理准备。"
---

Expected count per 1,000 trials ≈ **285.71428571**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.UniformIntegerDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new UniformIntegerDistribution(2, 8);
        double value = 1000 * (1.0 - d.cumulativeProbability(6));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
285.71428571
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · UniformIntegerDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/UniformIntegerDistribution.java)
- [UniformInteger distribution — Estimating a tail after the first cutoff](/blog/java-prob-uniforminteger-conditional/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each window has a 28.5714286% chance of exceeding 6. Scaling to 250 windows gives an expected count of 71.4285714. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `UniformIntegerDistribution(2, 8)`. What is the expected total for the day?
