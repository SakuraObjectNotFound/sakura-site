---
title: "LogNormal distribution — Sizing the share above a cutoff"
description: "Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale. A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。上尾由门槛右侧的质量组成。先把恰好落在门槛上的观测归类，再向业务解释超过门槛的比例。"
---

Archive date 2026-12-02. First published on 2026-12-12.

Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale.

## From the modelling assumptions to Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = 1.0 - d.cumulativeProbability(8);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.43688049
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Measuring the width of the middle half](/blog/java-prob-lognormal-iqr/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
The parameters live on the log scale. Entering the arithmetic mean of the byte counts would move the entire curve.

## A question to consider
Which comparison should trigger an alert when the threshold itself is a common observation?
