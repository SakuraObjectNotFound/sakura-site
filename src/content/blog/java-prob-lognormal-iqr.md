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

Interquartile range ≈ **5.07885344**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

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

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LogNormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LogNormalDistribution.java)
- [LogNormal distribution — Estimating a tail after the first cutoff](/blog/java-prob-lognormal-conditional/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Mark the median 7.3890561 between 5.2738209 and 10.3526743. The lower half of that interval spans 2.1152352 and the upper half spans 2.9636182. A single width hides where the median falls.

## A question to consider

For each observation from `LogNormalDistribution(2, 0.5)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
