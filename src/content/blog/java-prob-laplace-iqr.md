---
title: "Laplace distribution — Measuring the width of the middle half"
description: "A positional residual centred at zero with scale two pixels. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-11-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "以零为中心、尺度为 2 像素的位置残差。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **2.77258872**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LaplaceDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LaplaceDistribution(0, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
2.77258872
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LaplaceDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LaplaceDistribution.java)
- [Laplace distribution — Converting a tail into an expected count](/blog/java-prob-laplace-overflow/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Mark the median 0 between -1.3862944 and 1.3862944. The lower half of that interval spans 1.3862944 and the upper half spans 1.3862944. A single width hides where the median falls.

## A question to consider

For each observation from `LaplaceDistribution(0, 2)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
