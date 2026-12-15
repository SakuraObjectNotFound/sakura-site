---
title: "Pascal distribution — Probability inside a service window"
description: "Failures before three successes with per-attempt success probability 0.4 (window (2, 7]). Past gate one and no farther than gate two. The probability is about 51.527025%."
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数，区间为 (2, 7]。把两个端点当检票口，过了第一关、没超第二关的概率约为 51.527025%。"
---

Probability inside the interval ≈ **51.527025%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.PascalDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new PascalDistribution(3, 0.4);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.51527025
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Finding a cutoff for 90% coverage](/blog/java-prob-pascal-p90/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

At 7, the cumulative share reaches 83.2710246%. Of the original population, 31.744% lies at or below 2. Subtracting the two readings isolates the interval.Exactly 13.824% of the mass sits at 2.

## A question to consider

For `PascalDistribution(3, 0.4)`, what probability would you report if the lower endpoint 2 counted too?
