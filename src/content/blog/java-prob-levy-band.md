---
title: "Levy distribution — Probability inside a service window"
description: "A one-sided heavy-tail waiting model with location zero and scale one (window (0.7, 4]). The lower endpoint waits outside, the upper gets a seat. About 38.507735% of the probability lands inside."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "起点 0、尺度 1 的单侧重尾等待模型，区间为 (0.7, 4]。下界在门外，上界有座位，这段区间分到约 38.507735% 的概率。"
---

Probability inside the interval ≈ **38.507735%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.LevyDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new LevyDistribution(0, 1);
        double value = d.cumulativeProbability(4) - d.cumulativeProbability(0.7);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.38507735
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · LevyDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/LevyDistribution.java)
- [Levy distribution — Converting a tail into an expected count](/blog/java-prob-levy-overflow/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

At 4, the cumulative share reaches 61.7075077%. Of the original population, 23.1997724% lies at or below 0.7. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 0.7 under `LevyDistribution(0, 1)`? Would rounding the observations first change the count?
