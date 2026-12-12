---
title: "Pareto distribution — Measuring the width of the middle half"
description: "A heavy-tail model for objects at least 2 MB in size, with shape three. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "最低 2 MB、形状参数为 3 的大对象大小模型。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **0.97351727**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ParetoDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ParetoDistribution(2, 3);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.97351727
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ParetoDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ParetoDistribution.java)
- [Pareto distribution — Converting a tail into an expected count](/blog/java-prob-pareto-overflow/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Mark the median 2.5198421 between 2.2012848 and 3.1748021. The lower half of that interval spans 0.3185573 and the upper half spans 0.65496. A single width hides where the median falls.

## A question to consider

For each observation from `ParetoDistribution(2, 3)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
