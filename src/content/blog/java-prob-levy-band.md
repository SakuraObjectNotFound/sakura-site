---
title: "Levy distribution — Probability inside a service window"
description: "A one-sided heavy-tail waiting model with location zero and scale one. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "起点 0、尺度 1 的单侧重尾等待模型。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-10-03. First published on 2026-12-12.

A one-sided heavy-tail waiting model with location zero and scale one.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.cumulativeProbability(4) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.38507735
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [Levy distribution — Converting a tail into an expected count](/blog/java-prob-levy-overflow/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
The model has an infinite mean. A budget based on a finite sample mean can hinge on a single large observation.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
