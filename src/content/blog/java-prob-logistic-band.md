---
title: "Logistic distribution — Probability inside a service window"
description: "A continuous threshold model centred at five with scale 1.5. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-05-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "中位数为 5、尺度为 1.5 的连续阈值模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-05-08. First published on 2026-12-12.

A continuous threshold model centred at five with scale 1.5.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogisticDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogisticDistribution.java)
- [Logistic distribution — Estimating a tail after the first cutoff](/blog/java-prob-logistic-conditional/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Increasing scale spreads the thresholds. A hit rate measured at a single cut cannot describe that change.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
