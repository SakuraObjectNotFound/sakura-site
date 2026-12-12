---
title: "LogNormal distribution — Measuring the width of the middle half"
description: "Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-10-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "压缩后对象的大小，取自然对数后的均值为 2，标准差为 0.5。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Archive date 2026-10-21. First published on 2026-12-12.

Compressed object size, with mean 2 and standard deviation 0.5 on the natural-log scale.

## From the modelling assumptions to Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LogNormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LogNormalDistribution(2, 0.5);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
5.07885344
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Estimating a tail after the first cutoff](/blog/java-prob-lognormal-conditional/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
The parameters live on the log scale. Entering the arithmetic mean of the byte counts would move the entire curve.

## A question to consider
If two batches have the same interquartile range, which location statistic reveals a shift?
