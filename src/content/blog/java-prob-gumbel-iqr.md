---
title: "Gumbel distribution — Measuring the width of the middle half"
description: "A model for block maxima with location ten and scale two. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-07-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **3.14506717**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
3.14506717
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [Gumbel distribution — Sizing the share above a cutoff](/blog/java-prob-gumbel-exceed/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Mark the median 10.7330258 between 9.3467315 and 12.4917986. The lower half of that interval spans 1.3862944 and the upper half spans 1.7587728. A single width hides where the median falls.

## A question to consider

For each observation from `GumbelDistribution(10, 2)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
