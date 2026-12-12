---
title: "Pascal distribution — Probability inside a service window"
description: "Failures before three successes with per-attempt success probability 0.4. Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right."
pubDate: 2026-11-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Probability", "Commons Math"]
featured: false
draft: false
summaryZh: "每次成功率为 0.4，直到收集到三次成功前出现的失败次数。先算两个端点左侧的累计概率，再取差。下端点排除，上端点计入。"
---

Archive date 2026-11-09. First published on 2026-12-12.

Failures before three successes with per-attempt success probability 0.4.

## From the modelling assumptions to Java
Subtract the cumulative mass at the lower endpoint from that at the upper endpoint. The interval is open on the left and closed on the right.

Install JDK 17 and JBang, save the code as `Demo.java`, then run `jbang Demo.java` in its directory. The coordinates at the top pin the dependencies. The first run downloads them.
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
I evaluated the parameters with Commons Math 3.6.1 and cross-checked the result with the independent SciPy implementation. The number describes the specified model. Estimate its parameters again before applying it to observations.

## Sources and further reading
- [2016 · Commons Math 3.6.1 · PascalDistribution](https://github.com/apache/commons-math/blob/MATH_3_6_1/src/main/java/org/apache/commons/math3/distribution/PascalDistribution.java)
- [Pascal distribution — Finding a cutoff for 90% coverage](/blog/java-prob-pascal-p90/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
This axis counts failures. Add the three successes when converting it into a workload of attempts.

## A question to consider
How should a count-based test change if the report includes the lower endpoint?
