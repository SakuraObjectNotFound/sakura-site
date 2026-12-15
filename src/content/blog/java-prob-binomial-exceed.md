---
title: "Binomial distribution — Sizing the share above a cutoff"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3 (threshold 4). Landing on the line doesn’t count. The chance of going over is about 27.634453%."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核，阈值为 4。刚好踩在线上不算出界，这次越线概率约为 27.634453%。"
---

Probability above the cutoff ≈ **27.634453%**.

## Calculate it in Java
A strict exceedance lives to the right of the cutoff. Assign observations exactly on the cutoff before reporting the proportion over budget.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = 1.0 - d.cumulativeProbability(4);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.27634453
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Checking the coverage of a median cutoff](/blog/java-prob-binomial-median-check/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

The cumulative curve reads 72.365547% at 4. I would mark the upper tail separately as 27.634453% so the alert has an unambiguous direction.

## A question to consider

With `BinomialDistribution(12, 0.3)`, what happens to the expected count above 4 and its share when the sample grows from 100 to 1,000?
