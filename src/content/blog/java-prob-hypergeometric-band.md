---
title: "Hypergeometric distribution — Probability inside a service window"
description: "Marked items in a sample of six drawn without replacement from thirty items, eight of them marked. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "从 30 件库存中不放回抽查 6 件，库存中有 8 件带标记。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-08-07. First published on 2026-12-12.

Marked items in a sample of six drawn without replacement from thirty items, eight of them marked.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.HypergeometricDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new HypergeometricDistribution(30, 8, 6);
        double value = d.cumulativeProbability(3) - d.cumulativeProbability(0);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.84498674
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · HypergeometricDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/HypergeometricDistribution.java)
- [Hypergeometric distribution — Finding a cutoff for 90% coverage](/blog/java-prob-hypergeometric-p90/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Each draw changes the remaining inventory. Replacement matters particularly when a large fraction is inspected.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
