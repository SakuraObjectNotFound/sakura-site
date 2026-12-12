---
title: "Laplace distribution — Sizing the share above a cutoff"
description: "A positional residual centred at zero with scale two pixels. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "以零为中心、尺度为 2 像素的位置残差。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Archive date 2026-08-24. First published on 2026-12-12.

A positional residual centred at zero with scale two pixels.

## From the modelling assumptions to Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = 1.0 - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.30326533
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [Laplace distribution — Estimating a tail after the first cutoff](/blog/java-prob-laplace-conditional/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Positive and negative errors cancel in the mean. Inspect each tail to preserve the direction of the miss.

## A question to consider
Which comparison should trigger an alert when the threshold itself is a common observation?
