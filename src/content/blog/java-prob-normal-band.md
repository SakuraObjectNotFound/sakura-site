---
title: "Normal distribution — Probability inside a service window"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-01-22. First published on 2026-12-12.

Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = d.cumulativeProbability(14) - d.cumulativeProbability(11);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.53280721
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [Normal distribution — Measuring the width of the middle half](/blog/java-prob-normal-iqr/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
A symmetric curve can conceal a second population of slow requests. Inspect those requests separately.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
