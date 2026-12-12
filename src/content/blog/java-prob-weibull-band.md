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

Archive date 2026-09-19. First published on 2026-12-12.

A component lifetime model with shape 1.6 and scale eight hours.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Measuring the width of the middle half](/blog/java-prob-weibull-iqr/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
A shape above one gives an increasing hazard. Batch replacements change which ages appear in subsequent observations.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
