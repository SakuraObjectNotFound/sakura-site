---
title: "Logistic distribution — Sizing the share above a cutoff"
description: "A continuous threshold model centred at five with scale 1.5 (threshold 6). Cross equality off the list. The probability of a strict overrun is about 33.924363%."
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "中位数为 5、尺度为 1.5 的连续阈值模型，阈值为 6。把“刚好等于”请出名单，严格超限的概率约为 33.924363%。"
---

Probability above the cutoff ≈ **33.924363%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogisticDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogisticDistribution(5, 1.5);
        double value = 1.0 - d.cumulativeProbability(6);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.33924363
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [Logistic distribution — Probability inside a service window](/blog/java-prob-logistic-band/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

The cumulative curve reads 66.0756369% at 6. I would mark the upper tail separately as 33.9243631% so the alert has an unambiguous direction.

## A question to consider

With `LogisticDistribution(5, 1.5)`, what happens to the expected count above 6 and its share when the sample grows from 100 to 1,000?
