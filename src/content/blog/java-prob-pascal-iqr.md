---
title: "Pascal distribution — Measuring the width of the middle half"
description: "Failures before three successes with per-attempt success probability 0.4. Line up percentiles 25 and 75. They stand about 4 apart."
pubDate: 2026-01-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。第 25 和第 75 百分位站好，两人相距约 4。"
---

Interquartile range ≈ **4**.

## Calculate it in Java
Record both quartiles and subtract the lower from the upper. The resulting width retains the measurement unit and can be compared across like batches.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.inverseCumulativeProbability(0.75) - d.inverseCumulativeProbability(0.25);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
4.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Mark the median 4 between 2 and 6. The lower half of that interval spans 2 and the upper half spans 2. A single width hides where the median falls.

## A question to consider

For each observation from `PascalDistribution(3, 0.4)`, double the value and add one. Where do the quartiles move, and how wide is the interval now?
