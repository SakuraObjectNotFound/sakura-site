---
title: "Nakagami distribution — Measuring the width of the middle half"
description: "A nonnegative signal amplitude with shape two and spread three. Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches."
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度。分别记录上下四分位点再相减。跨度保留原始量纲，可以与另一个同单位批次比较。"
---

Interquartile range ≈ **0.8089154**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.80891540
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [Nakagami distribution — Converting a tail into an expected count](/blog/java-prob-nakagami-overflow/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Mark the median 1.5866696 between 1.200799 and 2.0097144. The lower half of that interval spans 0.3858707 and the upper half spans 0.4230447. A single width hides where the median falls.

## A question to consider

For each observation from `NakagamiDistribution(2, 3)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
