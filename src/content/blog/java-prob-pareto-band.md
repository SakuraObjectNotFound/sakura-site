---
title: "Pareto distribution — Probability inside a service window"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-12-06. First published on 2026-12-12.

A heavy-tail model for objects at least 2 MB in size, with shape three.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = d.cumulativeProbability(5) - d.cumulativeProbability(2.5);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.44800000
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [Pareto distribution — Measuring the width of the middle half](/blog/java-prob-pareto-iqr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
The lower bound defines the population. Smaller files need their own count in a storage estimate.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
