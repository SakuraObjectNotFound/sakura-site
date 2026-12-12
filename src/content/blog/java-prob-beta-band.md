---
title: "Beta distribution — Probability inside a service window"
description: "A conversion fraction bounded by zero and one, with shape parameters two and five. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "取值在 0 到 1 的转化率，形状参数分别为 2 和 5。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-10-03. First published on 2026-12-12.

A conversion fraction bounded by zero and one, with shape parameters two and five.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BetaDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BetaDistribution(2, 5);
        double value = d.cumulativeProbability(0.5) - d.cumulativeProbability(0.2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.54598500
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BetaDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BetaDistribution.java)
- [Beta distribution — Estimating a tail after the first cutoff](/blog/java-prob-beta-conditional/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
This describes uncertainty about the fraction. A future success count also depends on the batch size.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
