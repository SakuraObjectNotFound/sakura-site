---
title: "Normal distribution — Converting a tail into an expected count"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms (cutoff 14). Scale the probability up to a thousand trials. Pencil in about 158.65525393 overruns."
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒，超限门槛为 14。把超限概率放大一千倍，就有了每千次约 158.65525393 次的心理准备。"
---

Expected count per 1,000 trials ≈ **158.65525393**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = 1000 * (1.0 - d.cumulativeProbability(14));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
158.65525393
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [Normal distribution — Finding a cutoff for 90% coverage](/blog/java-prob-normal-p90/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each window has a 15.8655254% chance of exceeding 14. Scaling to 250 windows gives an expected count of 39.6638135. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `NormalDistribution(12, 2)`. What is the expected total for the day?
