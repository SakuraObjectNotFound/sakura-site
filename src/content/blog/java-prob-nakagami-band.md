---
title: "Nakagami distribution — Probability inside a service window"
description: "A nonnegative signal amplitude with shape two and spread three. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "形状 2、展布参数 3 的非负幅度。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-07-28. First published on 2026-12-12.

A nonnegative signal amplitude with shape two and spread three.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
```java
//DEPS org.apache.commons:commons-math3:3.6.1
import org.apache.commons.math3.distribution.NakagamiDistribution;

class Demo {
    public static void main(String[] args) {
        var d = new NakagamiDistribution(2, 3);
        double value = d.cumulativeProbability(2) - d.cumulativeProbability(1);
        System.out.printf(java.util.Locale.ROOT, "%.8f%n", value);
    }
}
```

## Reproduce the result

```text
0.60092254
```
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · NakagamiDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/NakagamiDistribution.java)
- [Nakagami distribution — Finding a cutoff for 90% coverage](/blog/java-prob-nakagami-p90/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
Spread represents expected squared amplitude. Document whether a sensor reports amplitude or power.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
