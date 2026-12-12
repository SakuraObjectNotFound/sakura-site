---
title: "Zipf distribution — Probability inside a service window"
description: "A lookup workload over thirty ranked keys with exponent 1.3. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "30 个键按热度排名，指数为 1.3 的查找负载。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Probability inside the interval ≈ **25.769092%**.

## Calculate it in Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.ZipfDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new ZipfDistribution(30, 1.3);
        double value = d.cumulativeProbability(7) - d.cumulativeProbability(2);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.25769092
```

## Sources and further reading
- [2016 · Commons Math 3.6.1 · ZipfDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/ZipfDistribution.java)
- [Zipf distribution — Converting a tail into an expected count](/blog/java-prob-zipf-overflow/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
Ranks start at one. Map unobserved keys explicitly before converting identifiers into ranks.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
