---
title: "F distribution — Sizing the share above a cutoff"
description: "A ratio of independent variance estimates with five numerator and twelve denominator degrees of freedom (threshold 1.3). Landing on the line doesn’t count. The chance of going over is about 32.696711%."
pubDate: 2026-04-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "两个独立方差估计之比，分子与分母自由度为 5 和 12，阈值为 1.3。刚好踩在线上不算出界，这次越线概率约为 32.696711%。"
---

Probability above the cutoff ≈ **32.696711%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.FDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new FDistribution(5, 12);
        double value = 1.0 - d.cumulativeProbability(1.3);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.32696711
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · FDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/FDistribution.java)
- [F distribution — Measuring the width of the middle half](/blog/java-prob-f-iqr/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

The cumulative curve reads 67.3032893% at 1.3. I would mark the upper tail separately as 32.6967107% so the alert has an unambiguous direction.

## A question to consider

With `FDistribution(5, 12)`, what happens to the expected count above 1.3 and its share when the sample grows from 100 to 1,000?
