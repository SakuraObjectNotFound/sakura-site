---
title: "Gumbel distribution — Probability inside a service window"
description: "A model for block maxima with location ten and scale two (window (9, 14]). Past gate one and no farther than gate two. The probability is about 68.112737%."
pubDate: 2026-02-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "位置为 10、尺度为 2 的分块极大值模型，区间为 (9, 14]。把两个端点当检票口，过了第一关、没超第二关的概率约为 68.112737%。"
---

Probability inside the interval ≈ **68.112737%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.GumbelDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new GumbelDistribution(10, 2);
        double value = d.cumulativeProbability(14) - d.cumulativeProbability(9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.68112737
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · GumbelDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/GumbelDistribution.java)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

At 14, the cumulative share reaches 87.3423018%. Of the original population, 19.2295646% lies at or below 9. Subtracting the two readings isolates the interval.

## A question to consider

What happens when you include 9 under `GumbelDistribution(10, 2)`? Would rounding the observations first change the count?
