---
title: "Normal distribution — Probability inside a service window"
description: "Batch duration under steady load, with a mean of 12 ms and a standard deviation of 2 ms (window (11, 14]). The lower endpoint waits outside, the upper gets a seat. About 53.280721% of the probability lands inside."
pubDate: 2026-01-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "正常负载时一次批处理耗时，均值 12 毫秒，标准差 2 毫秒，区间为 (11, 14]。下界在门外，上界有座位，这段区间分到约 53.280721% 的概率。"
---

Probability inside the interval ≈ **53.280721%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NormalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NormalDistribution(12, 2);
        double value = d.cumulativeProbability(14) - d.cumulativeProbability(11);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.53280721
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NormalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NormalDistribution.java)
- [Normal distribution — Measuring the width of the middle half](/blog/java-prob-normal-iqr/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

At 14, the cumulative share reaches 84.1344746%. Of the original population, 30.8537539% lies at or below 11. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 11 under `NormalDistribution(12, 2)`? Would rounding the observations first change the count?
