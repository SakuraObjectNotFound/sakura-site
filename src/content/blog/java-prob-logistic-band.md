---
title: "Logistic distribution — Probability inside a service window"
description: "A continuous threshold model centred at five with scale 1.5 (window (4, 7]). Subtract two cumulative readings and the slice between them weighs in at about 45.214784%."
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "中位数为 5、尺度为 1.5 的连续阈值模型，区间为 (4, 7]。拿两次累计概率做减法，夹在这段区间里的约有 45.214784%。"
---

Probability inside the interval ≈ **45.214784%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.45214784
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [Logistic distribution — Estimating a tail after the first cutoff](/blog/java-prob-logistic-conditional/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

At 7, the cumulative share reaches 79.1391473%. Of the original population, 33.9243631% lies at or below 4. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 4 under `LogisticDistribution(5, 1.5)`? Would rounding the observations first change the count?
