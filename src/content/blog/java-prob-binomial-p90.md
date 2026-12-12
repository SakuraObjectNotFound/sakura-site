---
title: "Binomial distribution — Finding a cutoff for 90% coverage"
description: "Manual reviews in twelve independent jobs, each with review probability 0.3. The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff."
pubDate: 2026-10-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "12 次独立作业中，每次有 0.3 的概率需要人工复核。反向累计函数从概率返回原始单位。上报这个门槛时，保留原始单位和覆盖率。"
---

90th percentile ≈ **6**.

## Calculate it in Java
The inverse cumulative function converts a probability into the original units. Keep the requested coverage next to the resulting cutoff.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.BinomialDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new BinomialDistribution(12, 0.3);
        double value = d.inverseCumulativeProbability(0.9);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
6.00000000
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · BinomialDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/BinomialDistribution.java)
- [Binomial distribution — Sizing the share above a cutoff](/blog/java-prob-binomial-exceed/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I would keep two adjacent rows in the acceptance test. The cutoff 5 covers 88.2151261%, while 6 covers 96.1399157%. This step crosses the 90% target. Report the attained coverage alongside the target.

## A question to consider

Under `BinomialDistribution(12, 0.3)`, how many extra exceedances per thousand would you expect if the cutoff fell from 6 to 5?
