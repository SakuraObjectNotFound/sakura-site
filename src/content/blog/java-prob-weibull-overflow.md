---
title: "Weibull distribution — Converting a tail into an expected count"
description: "A component lifetime model with shape 1.6 and scale eight hours (cutoff 10). Scale the probability up to a thousand trials. Pencil in about 239.52959801 overruns."
pubDate: 2026-12-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型，超限门槛为 10。把超限概率放大一千倍，就有了每千次约 239.52959801 次的心理准备。"
---

Expected count per 1,000 trials ≈ **239.52959801**.

## Calculate it in Java
Sum one exceedance indicator per observation. Common marginal probabilities give an expected count of volume times probability. Day-to-day variation is a separate quantity.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = 1000 * (1.0 - d.cumulativeProbability(10));
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
239.52959801
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Estimating a tail after the first cutoff](/blog/java-prob-weibull-conditional/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Each window has a 23.9529598% chance of exceeding 10. Scaling to 250 windows gives an expected count of 59.8823995. An expectation may be fractional even though every observed count is an integer.

## A question to consider

For the remaining 750 windows, suppose the exceedance rate is half the estimate from `WeibullDistribution(1.6, 8)`. What is the expected total for the day?
