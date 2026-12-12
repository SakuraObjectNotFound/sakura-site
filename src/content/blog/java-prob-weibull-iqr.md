---
title: "Weibull distribution — Measuring the width of the middle half"
description: "A component lifetime model with shape 1.6 and scale eight hours. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状参数 1.6、尺度 8 小时的器件寿命模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **6.13975563**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.WeibullDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new WeibullDistribution(1.6, 8);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
6.13975563
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · WeibullDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/WeibullDistribution.java)
- [Weibull distribution — Sizing the share above a cutoff](/blog/java-prob-weibull-exceed/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Mark the median 6.3621792 between 3.6720661 and 9.8118217. The lower half of that interval spans 2.6901132 and the upper half spans 3.4496425. A single width hides where the median falls.

## A question to consider

For each observation from `WeibullDistribution(1.6, 8)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
