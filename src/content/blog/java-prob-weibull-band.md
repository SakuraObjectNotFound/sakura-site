---
title: "Weibull distribution — Probability inside a service window"
description: "A component lifetime model with shape 1.6 and scale eight hours. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **47.948258%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.cumulativeProbability(10) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.47948258
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Measuring the width of the middle half](/blog/java-prob-weibull-iqr/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

At 10, the cumulative share reaches 76.0470402%. Of the original population, 28.0987817% lies at or below 4. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 4 under `WeibullDistribution(1.6, 8)`? Would rounding the observations first change the count?
