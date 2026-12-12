---
title: "Normal distribution — Measuring the width of the middle half"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-01-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **2.697959**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
2.69795900
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Mark the median 12 between 10.6510205 and 13.3489795. The lower half of that interval spans 1.3489795 and the upper half spans 1.3489795. A single width hides where the median falls.

## A question to consider

For each observation from `NormalDistribution(12, 2)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
